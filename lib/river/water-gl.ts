/**
 * Live water for the photo river (components/home/river-photo.tsx). Browser only, plain WebGL 1,
 * no library (~4 KB).
 *
 * The photo (tents + sky, cut at the river bank) is drawn above the horizon exactly like CSS
 * `object-fit: cover; object-position: 50% 100%`. Below the horizon the shader draws the river:
 * a mirror image of the photo (tents, sky, lights), broken up by flowing waves on a perspective
 * water plane — small, slow ripples far away, bigger and faster near the viewer — with light
 * streaks stretched down the water, glints on the crests, a dusk water tint, a dark wet line at
 * the bank and a darker foreground.
 *
 * Cost control: renders at ≤ 1.25× device pixels × 0.8, only while on screen and playing; one
 * still frame otherwise. Returns null when WebGL is not available (the CSS fallback stays).
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uTex;
uniform vec2 uRes;      // canvas size, px
uniform vec2 uImg;      // image size, px
uniform float uHorizon; // bank line, px from top
uniform float uTime;
varying vec2 vUv;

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
// Wave height on the water plane: a broad swell plus finer ripples moving at another speed.
float waves(vec2 q, float t) {
  return fbm(q + vec2(-t * 0.32, t * 0.05)) + 0.45 * noise(q * 3.1 + vec2(-t * 0.9, t * 0.2));
}
// Screen px -> image uv, like object-fit: cover; object-position: 50% 100% in a box of height uHorizon.
vec2 coverUv(vec2 px) {
  float s = max(uRes.x / uImg.x, uHorizon / uImg.y);
  return vec2(0.5 + (px.x - uRes.x * 0.5) / (s * uImg.x), 1.0 - (uHorizon - px.y) / (s * uImg.y));
}
vec3 sampleSky(vec2 px) {
  px.y = clamp(px.y, 0.0, uHorizon - 1.0);
  return texture2D(uTex, coverUv(px)).rgb;
}

void main() {
  vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  if (px.y < uHorizon) {
    gl_FragColor = vec4(sampleSky(px), 1.0);
    return;
  }

  float dy = px.y - uHorizon;
  float d = clamp(dy / max(uRes.y - uHorizon, 1.0), 0.0, 1.0); // 0 at the bank, 1 at the bottom
  float t = uTime;

  // Perspective water plane: far rows are compressed (z large), near rows wide.
  float z = 1.0 / (d * 0.92 + 0.08);
  float aspect = uRes.x / uRes.y;
  vec2 q = vec2((vUv.x - 0.5) * aspect * z * 2.4, z * 1.7);

  float e = 0.05;
  float h = waves(q, t);
  vec2 n = vec2(waves(q + vec2(e, 0.0), t) - h, waves(q + vec2(0.0, e), t) - h) / e;

  // Mirror the scene in the water, displaced by the wave slope (more near the viewer).
  float amp = mix(1.2, 26.0, d) * (uRes.y / 600.0);
  vec2 rp = vec2(px.x + n.x * amp, uHorizon - dy * 0.97 + n.y * amp * 0.7);
  float streak = 5.0 + 22.0 * d;
  vec3 refl = (sampleSky(rp) * 2.0 + sampleSky(rp + vec2(0.0, -streak)) + sampleSky(rp + vec2(0.0, streak))) * 0.25;

  float lum = dot(refl, vec3(0.299, 0.587, 0.114));
  vec3 body = mix(vec3(0.19, 0.15, 0.15), vec3(0.07, 0.08, 0.10), d);   // dusk river water
  float fres = mix(0.92, 0.55, d);                                       // reflection stronger far away
  vec3 col = mix(body, refl * 0.82, fres);

  // Glints: bright reflections (lamps, sun) sparkle on the crests.
  float crest = smoothstep(0.62, 0.92, h * 0.75 + 0.18);
  col += refl * smoothstep(0.5, 0.95, lum) * crest * 1.1;
  // Soft sky sheen on slopes facing the viewer.
  col += vec3(0.95, 0.6, 0.35) * pow(clamp(-n.y * 0.25, 0.0, 1.0), 3.0) * 0.12 * (1.0 - d);

  // Dark wet line where water meets the bank, a faint foam just below it.
  col = mix(col, vec3(0.10, 0.07, 0.06), exp(-dy / 2.2) * 0.65);
  col += vec3(1.0, 0.85, 0.7) * exp(-abs(dy - 5.0) / 2.0) * 0.08 * (0.6 + 0.4 * noise(vec2(px.x * 0.05 - t * 2.0, 1.0)));

  col *= mix(1.0, 0.78, d * d);
  gl_FragColor = vec4(col, 1.0);
}`;

export type WaterHandle = {
  setPlaying: (on: boolean) => void;
  destroy: () => void;
};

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

/**
 * Starts the water on `canvas` using the already-loaded `img`. `horizon` = bank line as a
 * fraction of the canvas height (from the top). Calls `onReady` after the first frame is drawn.
 */
export function startWater(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  horizon: () => number,
  onReady: () => void,
): WaterHandle | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  // One triangle covering the screen.
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);

  const u = (name: string) => gl.getUniformLocation(prog, name);
  const uRes = u("uRes"), uImg = u("uImg"), uHorizon = u("uHorizon"), uTime = u("uTime");
  gl.uniform1i(u("uTex"), 0);
  gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);

  let raf = 0;
  let playing = false;
  let ready = false;
  let start = performance.now();
  let elapsed = 0; // seconds of water time, kept across pauses

  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.8;
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };
  const draw = () => {
    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uHorizon, Math.round(canvas.height * horizon()));
    gl.uniform1f(uTime, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!ready) {
      ready = true;
      onReady();
    }
  };
  const frame = (now: number) => {
    elapsed += Math.min((now - start) / 1000, 0.1);
    start = now;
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
    canvas.style.opacity = "0"; // the CSS still picture shows through
  };
  canvas.addEventListener("webglcontextlost", onLost);

  draw();

  return {
    setPlaying(on) {
      if (on === playing) return;
      playing = on;
      cancelAnimationFrame(raf);
      if (on) {
        start = performance.now();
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
