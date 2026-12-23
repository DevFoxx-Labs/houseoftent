/**
 * River ambience for the river section (docs/features/river-section.md). Browser only.
 *
 * Default: synthesised live with the Web Audio API — no file, no third party, no network:
 *   - "body":   brown noise through a low-pass  → the deep, steady push of a big river
 *   - "wash":   pink noise through a band-pass  → water moving, slowly swelling (LFO)
 *   - "babble": pink noise, higher band-pass    → small ripples, drifting left/right in stereo
 * Each noise buffer is generated per channel (wide stereo) and cross-faded at the loop point,
 * so there is no click. Optional: a real recording (RIVER_AUDIO_SRC, same-origin /audio/...).
 *
 * Never starts on its own: browsers only allow audio after a tap, and the button is off by
 * default. Fades in and out; fades out while the section is off screen. Nothing is stored.
 */

type Ctx = AudioContext;

const LOOP_SECONDS = 8;
const FADE_SECONDS = 0.6;
const VOLUME = 0.55;

function noiseBuffer(ctx: Ctx, kind: "brown" | "pink"): AudioBuffer {
  const rate = ctx.sampleRate;
  const fade = Math.floor(rate * 0.25);
  const len = Math.floor(rate * LOOP_SECONDS);
  const total = len + fade;
  const buffer = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const raw = new Float32Array(total);
    let last = 0;
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < total; i++) {
      const white = Math.random() * 2 - 1;
      if (kind === "brown") {
        last = (last + 0.02 * white) / 1.02;
        raw[i] = last * 3.5;
      } else {
        // Paul Kellet's pink-noise filter.
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }
    // Seamless loop: blend the extra tail into the start.
    const out = buffer.getChannelData(ch);
    for (let i = 0; i < len; i++) out[i] = raw[i];
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      out[i] = raw[i] * k + raw[len + i] * (1 - k);
    }
  }
  return buffer;
}

function lfo(ctx: Ctx, freq: number, depth: number, target: AudioParam): OscillatorNode {
  const osc = ctx.createOscillator();
  osc.frequency.value = freq;
  const gain = ctx.createGain();
  gain.gain.value = depth;
  osc.connect(gain).connect(target);
  osc.start();
  return osc;
}

export class RiverSound {
  private ctx: Ctx;
  private master: GainNode;
  private built = false;
  private audioEl: HTMLAudioElement | null = null;
  private suspendTimer: number | undefined;

  private constructor(ctx: Ctx, private src: string | null) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(ctx.destination);
  }

  /** Must be called from a user gesture (click). Returns null if the browser has no Web Audio. */
  static create(src: string | null): RiverSound | null {
    const Ctor: typeof AudioContext | undefined =
      typeof window === "undefined"
        ? undefined
        : window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    return new RiverSound(new Ctor(), src);
  }

  private build() {
    if (this.built) return;
    this.built = true;
    const ctx = this.ctx;

    if (this.src) {
      const el = new Audio(this.src);
      el.loop = true;
      el.preload = "auto";
      ctx.createMediaElementSource(el).connect(this.master);
      this.audioEl = el;
      return;
    }

    const brown = noiseBuffer(ctx, "brown");
    const pink = noiseBuffer(ctx, "pink");

    const play = (buf: AudioBuffer, offset: number) => {
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      s.start(0, offset);
      return s;
    };

    // Body: deep steady flow.
    const bodyLp = ctx.createBiquadFilter();
    bodyLp.type = "lowpass";
    bodyLp.frequency.value = 420;
    const bodyGain = ctx.createGain();
    bodyGain.gain.value = 0.85;
    play(brown, 0).connect(bodyLp).connect(bodyGain).connect(this.master);

    // Wash: moving water that swells slowly.
    const washBp = ctx.createBiquadFilter();
    washBp.type = "bandpass";
    washBp.frequency.value = 850;
    washBp.Q.value = 0.5;
    const washGain = ctx.createGain();
    washGain.gain.value = 0.32;
    play(pink, 0).connect(washBp).connect(washGain).connect(this.master);
    lfo(ctx, 0.09, 0.14, washGain.gain);
    lfo(ctx, 0.05, 180, washBp.frequency);

    // Babble: small ripples, drifting across the stereo field.
    const babBp = ctx.createBiquadFilter();
    babBp.type = "bandpass";
    babBp.frequency.value = 2300;
    babBp.Q.value = 1.1;
    const babGain = ctx.createGain();
    babGain.gain.value = 0.09;
    const pan = ctx.createStereoPanner();
    play(pink, LOOP_SECONDS / 2).connect(babBp).connect(babGain).connect(pan).connect(this.master);
    lfo(ctx, 0.31, 0.05, babGain.gain);
    lfo(ctx, 1.7, 0.025, babGain.gain);
    lfo(ctx, 0.045, 0.45, pan.pan);
  }

  async start(): Promise<void> {
    window.clearTimeout(this.suspendTimer);
    this.build();
    await this.ctx.resume();
    if (this.audioEl) await this.audioEl.play().catch(() => undefined);
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(VOLUME, now, FADE_SECONDS);
  }

  /** Fades out, then suspends the audio engine (no CPU while silent). */
  stop(): void {
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0, now, FADE_SECONDS / 2);
    window.clearTimeout(this.suspendTimer);
    this.suspendTimer = window.setTimeout(() => {
      this.audioEl?.pause();
      void this.ctx.suspend();
    }, FADE_SECONDS * 4000);
  }

  dispose(): void {
    window.clearTimeout(this.suspendTimer);
    this.audioEl?.pause();
    void this.ctx.close();
  }
}
