/**
 * Cinematic river for the photo look (components/home/river-photo.tsx). Browser only, plain
 * WebGL 1, no library. Real-time graphics techniques, applied to a 2D photo scene:
 *
 *  1. Water shader     — the photo (tents, sky, lights) mirrored on a perspective water plane and
 *                        broken up by flowing waves; light streaks, crest glints, wet bank line.
 *  2. Emissive light   — tent lanterns flicker; the fire lights the sand; every diya throws a
 *                        shimmering reflection streak and a pool of light on the water.
 *  3. Particle system  — sparks rising from the fire, golden dust over the camp, floating diyas
 *                        (bowl, marigold rim, flickering flame). Stateless: positions come from
 *                        a seed + time in the vertex shader.
 *  4. Instancing       — all sparks and dust are one draw call (one point list); diyas another.
 *  5. Bloom + grading  — bright parts glow (bright-pass → blur at ¼ res → add), then a filmic
 *                        tone curve, cool shadows / warm highlights, vignette and film grain.
 *  + Bank mist drifting along the horizon.
 *
 * Cost control: renders at ≤ 1.25× device pixels × 0.8, lowers that automatically if frames are
 * slow, runs only while on screen and playing (one still frame otherwise). Returns null when
 * WebGL or render targets are unavailable: the HTML still picture stays.
 */

const PRECISION = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

const NOISE = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
`;

/* Full-screen triangle for every post pass. */
const FS_VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/* Pass 1 — the scene: photo above the bank, water below, emissive lights, mist. */
const SCENE_FRAG = PRECISION + NOISE + `
uniform sampler2D uTex;
uniform vec2 uRes;      // render size, px
uniform vec2 uImg;      // photo size, px
uniform float uHorizon; // bank line, px from top
uniform float uTime;
uniform float uScale;   // px per "design px" (height / 600)
uniform vec2 uFire;     // fire position, px
uniform vec4 uDiya[10]; // x, y, size, flicker
uniform float uDiyaCount;
varying vec2 vUv;

float waves(vec2 q, float t) {
  return fbm(q + vec2(-t * 0.32, t * 0.05)) + 0.45 * noise(q * 3.1 + vec2(-t * 0.9, t * 0.2));
}
vec2 coverUv(vec2 px) {
  float s = max(uRes.x / uImg.x, uHorizon / uImg.y);
  return vec2(0.5 + (px.x - uRes.x * 0.5) / (s * uImg.x), 1.0 - (uHorizon - px.y) / (s * uImg.y));
}
vec3 sky(vec2 px) {
  px.y = clamp(px.y, 0.0, uHorizon - 1.0);
  return texture2D(uTex, coverUv(px)).rgb;
}

void main() {
  vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  float t = uTime;
  vec3 col;

  if (px.y < uHorizon) {
    col = sky(px);
    // Emissive: warm, bright pixels (lanterns, fire, glowing canvas) flicker a little.
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    float warm = smoothstep(0.6, 0.9, lum) * step(col.b, col.r * 0.75);
    col *= 1.0 + (noise(px * 0.03 / uScale + vec2(t * 3.1, t * 2.3)) - 0.5) * 0.2 * warm;
    // Fire light on the sand around the fire.
    vec2 fd = (px - uFire) / (uScale * 70.0);
    float fl = 0.7 + 0.3 * noise(vec2(t * 7.0, 3.0));
    col += vec3(1.0, 0.52, 0.2) * exp(-dot(fd, fd)) * 0.16 * fl;
  } else {
    float dy = px.y - uHorizon;
    float d = clamp(dy / max(uRes.y - uHorizon, 1.0), 0.0, 1.0);
    float z = 1.0 / (d * 0.92 + 0.08);
    vec2 q = vec2((vUv.x - 0.5) * (uRes.x / uRes.y) * z * 2.4, z * 1.7);
    float e = 0.05;
    float h = waves(q, t);
    vec2 n = vec2(waves(q + vec2(e, 0.0), t) - h, waves(q + vec2(0.0, e), t) - h) / e;

    float amp = mix(1.2, 26.0, d) * uScale;
    vec2 rp = vec2(px.x + n.x * amp, uHorizon - dy * 0.97 + n.y * amp * 0.7);
    float streak = (5.0 + 22.0 * d) * uScale;
    vec3 refl = (sky(rp) * 2.0 + sky(rp + vec2(0.0, -streak)) + sky(rp + vec2(0.0, streak))) * 0.25;

    float lum = dot(refl, vec3(0.299, 0.587, 0.114));
    vec3 body = mix(vec3(0.19, 0.15, 0.15), vec3(0.06, 0.07, 0.09), d);
    col = mix(body, refl * 0.82, mix(0.92, 0.55, d));
    float crest = smoothstep(0.62, 0.92, h * 0.75 + 0.18);
    col += refl * smoothstep(0.5, 0.95, lum) * crest * 1.1;
    col += vec3(0.95, 0.6, 0.35) * pow(clamp(-n.y * 0.25, 0.0, 1.0), 3.0) * 0.12 * (1.0 - d);

    // Emissive: each diya's reflection (a long streak broken by the waves) + a pool of light.
    vec3 em = vec3(0.0);
    for (int i = 0; i < 10; i++) {
      if (float(i) >= uDiyaCount) break;
      vec4 dv = uDiya[i];
      float sz = dv.z;
      float below = px.y - dv.y;
      float dxx = px.x + n.x * amp * 0.5 - dv.x;
      float len = sz * 7.0;
      float wid = sz * (0.35 + max(below, 0.0) / len * 0.7);
      float st = exp(-dxx * dxx / (wid * wid)) * exp(-max(below, 0.0) / len) * smoothstep(-sz * 0.5, sz * 0.6, below);
      float shimmer = 0.4 + 0.9 * smoothstep(0.35, 0.8, noise(vec2(px.x * 0.05 / uScale, px.y * 0.4 / uScale - t * 1.6)));
      em += vec3(1.0, 0.58, 0.22) * st * shimmer * dv.w * 0.95;
      vec2 dd = (px - dv.xy) / (sz * 3.4);
      em += vec3(1.0, 0.5, 0.2) * exp(-dot(dd, dd)) * 0.16 * dv.w;
    }
    col += em;

    col = mix(col, vec3(0.10, 0.07, 0.06), exp(-dy / (2.2 * uScale)) * 0.65);
    col += vec3(1.0, 0.85, 0.7) * exp(-abs(dy - 5.0 * uScale) / (2.0 * uScale)) * 0.08
         * (0.6 + 0.4 * noise(vec2(px.x * 0.05 / uScale - t * 2.0, 1.0)));
    col *= mix(1.0, 0.78, d * d);
  }

  // Mist drifting along the bank.
  // Thin, patchy mist hugging the water line (stronger just above the water than over the tents).
  float off = px.y - uHorizon;
  float band = exp(-abs(off) / (uRes.y * (off < 0.0 ? 0.035 : 0.05)));
  float fog = smoothstep(0.35, 0.8, fbm(vec2(px.x / uRes.x * 3.0 - t * 0.03, px.y / uRes.y * 7.0 + t * 0.012)));
  col = mix(col, vec3(0.62, 0.5, 0.46), clamp(band * fog * 0.45, 0.0, 0.4));

  gl_FragColor = vec4(col, 1.0);
}`;

/* Pass 2 — particles (sparks, dust, diyas) as point sprites. Premultiplied alpha:
   alpha 0 = additive light, alpha 1 = solid (diya bowl). Blend: ONE, ONE_MINUS_SRC_ALPHA. */
const PART_VERT = `
attribute vec4 aA;      // mode 0: kind, seed1, seed2, phase · mode 1: x, y, size, flicker
uniform float uMode;
uniform vec2 uRes;
uniform float uHorizon;
uniform float uTime;
uniform float uScale;
uniform vec2 uFire;
varying float vKind;
varying float vAlpha;
void main() {
  vec2 p;
  float size;
  if (uMode < 0.5) {
    float s1 = aA.y, s2 = aA.z, ph = aA.w;
    if (aA.x < 0.5) {            // spark from the fire
      float life = 2.4 + s2 * 1.8;
      float tt = mod(uTime + ph * life, life);
      float k = tt / life;
      p = uFire + vec2((s1 - 0.5) * 16.0 + sin(tt * 3.0 + s1 * 6.0) * 10.0 * k, -tt * (34.0 + s2 * 34.0) - 6.0) * uScale;
      vAlpha = (1.0 - k) * smoothstep(0.0, 0.08, k);
      size = (1.6 + s2 * 2.0) * uScale;
      vKind = 0.0;
    } else {                     // golden dust drifting over the camp
      p = vec2(s1 * uRes.x, uHorizon * (0.35 + 0.6 * s2))
        + vec2(sin(uTime * 0.13 + ph * 6.0) * 34.0, cos(uTime * 0.17 + ph * 5.0) * 12.0) * uScale;
      vAlpha = 0.25 + 0.3 * (0.5 + 0.5 * sin(uTime * (0.7 + s2) + ph * 9.0));
      size = (1.3 + s1 * 1.6) * uScale;
      vKind = 1.0;
    }
  } else {                       // diya
    p = aA.xy;
    size = aA.z * 4.0;
    vAlpha = aA.w;
    vKind = 2.0;
  }
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(size * 3.0, 1.0);
}`;

const PART_FRAG = PRECISION + `
varying float vKind;
varying float vAlpha;
void main() {
  vec2 pc = gl_PointCoord;
  if (vKind < 1.5) {
    float r = length(pc - 0.5) * 2.0;
    float a = exp(-r * r * 5.0) * vAlpha;
    vec3 c = vKind < 0.5 ? vec3(1.0, 0.55, 0.18) * 1.8 : vec3(1.0, 0.82, 0.5) * 0.9;
    gl_FragColor = vec4(c * a, 0.0);
    return;
  }
  // Diya: dark leaf bowl with a marigold rim, flame above, warm halo.
  vec2 b = (pc - vec2(0.5, 0.6)) / vec2(0.26, 0.075);
  float bowl = step(dot(b, b), 1.0) * step(0.585, pc.y);
  float rim = exp(-pow((pc.y - 0.585) / 0.018, 2.0)) * step(abs(pc.x - 0.5), 0.25);
  vec2 f = (pc - vec2(0.5, 0.49)) / vec2(0.045, 0.1);
  f.y += f.x * f.x * 0.2;
  float flame = exp(-dot(f, f) * 1.6) * vAlpha;
  float core = exp(-dot(f * 1.8, f * 1.8)) * vAlpha;
  vec2 g = (pc - vec2(0.5, 0.5)) / 0.32;
  float halo = exp(-dot(g, g) * 1.3) * 0.55 * vAlpha;
  vec3 light = vec3(1.0, 0.55, 0.18) * flame * 1.6 + vec3(1.0, 0.95, 0.8) * core * 1.4
             + vec3(1.0, 0.5, 0.2) * halo + vec3(1.0, 0.6, 0.1) * rim * 0.9;
  vec3 solid = vec3(0.16, 0.09, 0.04);
  gl_FragColor = vec4(solid * bowl * (1.0 - rim) + light, bowl);
}`;

/* Pass 3 — bloom: bright-pass, then separable gaussian blur. */
const BRIGHT_FRAG = PRECISION + `
uniform sampler2D uSrc;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uSrc, vUv).rgb;
  // Luminance (not the brightest channel), so the orange sky doesn't glow — only lamps, sun, fire, diyas.
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  gl_FragColor = vec4(c * smoothstep(0.72, 0.98, l), 1.0);
}`;

const BLUR_FRAG = PRECISION + `
uniform sampler2D uSrc;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uSrc, vUv).rgb * 0.227027;
  c += texture2D(uSrc, vUv + uDir * 1.3846).rgb * 0.3162162;
  c += texture2D(uSrc, vUv - uDir * 1.3846).rgb * 0.3162162;
  c += texture2D(uSrc, vUv + uDir * 3.2308).rgb * 0.0702703;
  c += texture2D(uSrc, vUv - uDir * 3.2308).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}`;

/* Pass 4 — composite: scene + bloom, filmic curve, split toning, vignette, grain. */
const COMPOSITE_FRAG = PRECISION + `
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uRes;
uniform float uTime;
varying vec2 vUv;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(uScene, vUv).rgb + texture2D(uBloom, vUv).rgb * 0.7;
  c = mix(c, aces(c * 1.1), 0.55);
  // Gentle S-curve: deeper shadows, same highlights.
  c = c * c * (3.0 - 2.0 * c) * 0.35 + c * 0.65;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c *= mix(vec3(0.93, 0.98, 1.07), vec3(1.05, 1.0, 0.92), smoothstep(0.15, 0.75, l));
  c = mix(vec3(l), c, 1.08);
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q, q) * 0.5;
  float g = fract(sin(dot(floor(vUv * uRes) + floor(uTime * 24.0), vec2(12.9898, 78.233))) * 43758.5453);
  c += (g - 0.5) * 0.022;
  gl_FragColor = vec4(c, 1.0);
}`;

export type WaterHandle = {
  setPlaying: (on: boolean) => void;
  destroy: () => void;
};

type Target = { fb: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number };

/** Fire in the photo (image uv): the man's fire on the bank, left of centre. */
const FIRE_UV = { u: 0.2845, v: 0.86 };
const SPARKS = 36;
const DUST = 34;

/** Floating diyas: start x (0–1), depth on the water (0 bank – 1 front), phase. */
const DIYAS = [
  { x: 0.08, d: 0.14, p: 0.3 },
  { x: 0.55, d: 0.2, p: 1.1 },
  { x: 0.83, d: 0.27, p: 2.4 },
  { x: 0.31, d: 0.34, p: 3.7 },
  { x: 0.67, d: 0.43, p: 0.9 },
  { x: 0.18, d: 0.52, p: 5.2 },
  { x: 0.92, d: 0.6, p: 4.1 },
  { x: 0.45, d: 0.68, p: 2.0 },
  { x: 0.05, d: 0.76, p: 3.1 },
];

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn("[river] shader:", gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

function program(gl: WebGLRenderingContext, vert: string, frag: string): WebGLProgram | null {
  const vs = compile(gl, gl.VERTEX_SHADER, vert);
  const fs = compile(gl, gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) return null;
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn("[river] link:", gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

function texture(gl: WebGLRenderingContext): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return t;
}

function target(gl: WebGLRenderingContext): Target | null {
  const tex = texture(gl);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  const fb = gl.createFramebuffer();
  if (!fb) return null;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return ok ? { fb, tex, w: 1, h: 1 } : null;
}

function sizeTarget(gl: WebGLRenderingContext, t: Target, w: number, h: number) {
  if (t.w === w && t.h === h) return;
  t.w = w;
  t.h = h;
  gl.bindTexture(gl.TEXTURE_2D, t.tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
}

/**
 * Starts the river on `canvas` with the loaded photo `img` (cut at the river bank).
 * `horizon` = bank line as a fraction of the canvas height. `onReady` fires after the first frame.
 */
export function startWater(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  horizon: () => number,
  onReady: () => void,
): WaterHandle | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
  if (!gl) return null;

  const scene = program(gl, FS_VERT, SCENE_FRAG);
  const parts = program(gl, PART_VERT, PART_FRAG);
  const bright = program(gl, FS_VERT, BRIGHT_FRAG);
  const blur = program(gl, FS_VERT, BLUR_FRAG);
  const comp = program(gl, FS_VERT, COMPOSITE_FRAG);
  const tScene = target(gl);
  const tA = target(gl);
  const tB = target(gl);
  if (!scene || !parts || !bright || !blur || !comp || !tScene || !tA || !tB) return null;

  // Geometry: full-screen triangle; static sparks + dust; dynamic diyas.
  const triBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, triBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const seeds = new Float32Array((SPARKS + DUST) * 4);
  for (let i = 0; i < SPARKS + DUST; i++) {
    seeds.set([i < SPARKS ? 0 : 1, Math.random(), Math.random(), Math.random()], i * 4);
  }
  const seedBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

  const diyaData = new Float32Array(DIYAS.length * 4);
  const diyaBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, diyaBuf);
  gl.bufferData(gl.ARRAY_BUFFER, diyaData.byteLength, gl.DYNAMIC_DRAW);

  const photo = texture(gl);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  const loc = (p: WebGLProgram) => (name: string) => gl.getUniformLocation(p, name);
  const S = loc(scene), P = loc(parts), B = loc(bright), L = loc(blur), C = loc(comp);

  const fullscreen = (p: WebGLProgram) => {
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, triBuf);
    const a = gl.getAttribLocation(p, "aPos");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  };
  const into = (t: Target | null, w: number, h: number) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.fb : null);
    gl.viewport(0, 0, w, h);
  };

  let raf = 0;
  let playing = false;
  let ready = false;
  let last = performance.now();
  let elapsed = 0;
  let quality = 1; // lowered automatically if frames are slow
  let slow = 0;

  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.8 * quality;
    const w = Math.max(2, Math.round(canvas.clientWidth * scale));
    const h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    sizeTarget(gl, tScene, w, h);
    sizeTarget(gl, tA, Math.ceil(w / 4), Math.ceil(h / 4));
    sizeTarget(gl, tB, Math.ceil(w / 4), Math.ceil(h / 4));
  };

  const draw = () => {
    resize();
    const W = canvas.width;
    const H = canvas.height;
    const hz = Math.round(H * horizon());
    const sc = H / 600;
    const t = elapsed;

    // Fire position on screen (same cover mapping as the shader).
    const s = Math.max(W / iw, hz / ih);
    const fire = [W / 2 + (FIRE_UV.u - 0.5) * s * iw, hz - (1 - FIRE_UV.v) * s * ih];

    // Diyas drift with the current: near ones bigger and faster.
    const water = H - hz;
    const margin = 60 * sc;
    // Diya size follows the narrower of height and width, so phones don't get oversized lamps.
    const ds = Math.min(sc, W / 650);
    DIYAS.forEach((dy, i) => {
      const speed = (6 + 34 * dy.d) * ds;
      const x = ((((dy.x * (W + 2 * margin) + t * speed) % (W + 2 * margin)) + (W + 2 * margin)) % (W + 2 * margin)) - margin;
      const y = hz + dy.d * water * 0.92 + Math.sin(t * 1.3 + dy.p) * 1.2 * sc * dy.d;
      const size = (3 + 14 * dy.d) * ds;
      const flick = 0.78 + 0.12 * Math.sin(t * 9.1 + dy.p * 7) + 0.1 * Math.sin(t * 13.7 + dy.p * 3);
      diyaData.set([x, y, size, flick], i * 4);
    });

    // 1. Scene into the scene target.
    into(tScene, W, H);
    fullscreen(scene);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, photo);
    gl.uniform1i(S("uTex"), 0);
    gl.uniform2f(S("uRes"), W, H);
    gl.uniform2f(S("uImg"), iw, ih);
    gl.uniform1f(S("uHorizon"), hz);
    gl.uniform1f(S("uTime"), t);
    gl.uniform1f(S("uScale"), sc);
    gl.uniform2f(S("uFire"), fire[0], fire[1]);
    gl.uniform4fv(S("uDiya[0]"), diyaData);
    gl.uniform1f(S("uDiyaCount"), DIYAS.length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 2. Particles on top (premultiplied blending).
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(parts);
    gl.uniform2f(P("uRes"), W, H);
    gl.uniform1f(P("uHorizon"), hz);
    gl.uniform1f(P("uTime"), t);
    gl.uniform1f(P("uScale"), sc);
    gl.uniform2f(P("uFire"), fire[0], fire[1]);
    const aA = gl.getAttribLocation(parts, "aA");
    gl.enableVertexAttribArray(aA);
    gl.uniform1f(P("uMode"), 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.vertexAttribPointer(aA, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, SPARKS + DUST);
    gl.uniform1f(P("uMode"), 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, diyaBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, diyaData);
    gl.vertexAttribPointer(aA, 4, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, DIYAS.length);
    gl.disable(gl.BLEND);

    // 3. Bloom at quarter resolution: bright-pass, then two rounds of blur.
    const bw = tA.w, bh = tA.h;
    into(tA, bw, bh);
    fullscreen(bright);
    gl.bindTexture(gl.TEXTURE_2D, tScene.tex);
    gl.uniform1i(B("uSrc"), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    fullscreen(blur);
    gl.uniform1i(L("uSrc"), 0);
    for (const r of [1, 2]) {
      into(tB, bw, bh);
      gl.bindTexture(gl.TEXTURE_2D, tA.tex);
      gl.uniform2f(L("uDir"), r / bw, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      into(tA, bw, bh);
      gl.bindTexture(gl.TEXTURE_2D, tB.tex);
      gl.uniform2f(L("uDir"), 0, r / bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // 4. Composite to the screen with colour grading.
    into(null, W, H);
    fullscreen(comp);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tScene.tex);
    gl.uniform1i(C("uScene"), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, tA.tex);
    gl.uniform1i(C("uBloom"), 1);
    gl.uniform2f(C("uRes"), W, H);
    gl.uniform1f(C("uTime"), t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);

    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const frame = (now: number) => {
    const dt = now - last;
    last = now;
    elapsed += Math.min(dt / 1000, 0.1);
    // Adaptive quality: a run of slow frames lowers the render resolution (not below 55 %).
    if (dt > 30) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 45 && quality > 0.55) {
      quality *= 0.8;
      slow = 0;
    }
    draw();
    raf = requestAnimationFrame(frame);
  };

  const ro = new ResizeObserver(() => {
    if (!playing) draw();
  });
  ro.observe(canvas);

  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    canvas.style.opacity = "0"; // the HTML still picture shows through
  };
  canvas.addEventListener("webglcontextlost", onLost);

  draw();

  return {
    setPlaying(on) {
      if (on === playing) return;
      playing = on;
      cancelAnimationFrame(raf);
      if (on) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        draw();
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
