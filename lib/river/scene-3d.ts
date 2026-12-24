/**
 * 3D river scene (RIVER_VARIANT=3d; components/home/river-3d.tsx). Browser only. Three.js is
 * loaded with a dynamic import, so it is a separate chunk downloaded only when the river band
 * comes near the screen — the home page's first load does not include it.
 *
 * Techniques:
 *  1. Procedural modelling — every Kalpvasi tent is built in code: square canvas walls, pyramid
 *     roof, terracotta border and scalloped valance (canvas textures drawn at runtime), a glowing
 *     doorway, bamboo poles and saffron flags. Rows are laid out with seeded jitter.
 *  2. PBR materials — canvas cloth (MeshPhysicalMaterial with sheen), sand, wet sand (low
 *     roughness), bamboo; lit by the sun + sky light, tone-mapped with ACES.
 *  3. Instancing — one InstancedMesh per part (walls, roofs, doors, poles, flags, diya bowls):
 *     dozens of tents in a handful of draw calls.
 *  4. Shadow mapping — a low dusk sun behind the camp casts long soft tent shadows onto the sand.
 *  5. Water shader — a planar mirror (Reflector) of the whole scene, distorted by flowing
 *     procedural waves, fresnel, sun glints and distance fog.
 *  6. Emissive lighting — lanterns, doorways, campfire (with a flickering point light), diyas and
 *     far bridge lights are HDR-bright, so they glow and reflect.
 *  7. Particle systems — campfire embers, golden dust over the camp, far city lights.
 *  8. Bloom & colour grading — UnrealBloom, then vignette, split toning and film grain.
 *
 * Cost control: pixel ratio ≤ 1.25 (lowered automatically on slow frames), reflection at half
 * resolution, renders only while visible and playing (one still frame otherwise).
 */
import type * as T from "three";

export type SceneHandle = {
  setPlaying: (on: boolean) => void;
  destroy: () => void;
};

/** Small seeded random, so the camp looks the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────────── Canvas textures, drawn at runtime (no downloads) ───────────── */

function canvasTexture(THREE: typeof T, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true): T.CanvasTexture {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d")!);
  const tex = new THREE.CanvasTexture(el);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Canvas weave: ivory cloth with fine threads and slight stains. */
function weave(c: CanvasRenderingContext2D, w: number, h: number, base: string) {
  c.fillStyle = base;
  c.fillRect(0, 0, w, h);
  const r = rng(7);
  for (let i = 0; i < w * 3; i++) {
    c.fillStyle = `rgba(90,60,30,${0.03 + r() * 0.05})`;
    c.fillRect(r() * w, r() * h, 1, 3 + r() * 6);
    c.fillStyle = `rgba(255,250,235,${0.04 + r() * 0.05})`;
    c.fillRect(r() * w, r() * h, 3 + r() * 6, 1);
  }
  for (let i = 0; i < 6; i++) {
    const g = c.createRadialGradient(r() * w, r() * h, 0, r() * w, r() * h, 20 + r() * 50);
    g.addColorStop(0, "rgba(120,80,40,0.08)");
    g.addColorStop(1, "rgba(120,80,40,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }
}

/** Wall cloth: weave, terracotta border at the bottom, scalloped valance at the top. One side per repeat. */
function wallTexture(THREE: typeof T) {
  const tex = canvasTexture(THREE, 512, 512, (c) => {
    weave(c, 512, 512, "#efe4cf");
    c.fillStyle = "#9c2f1c";
    c.fillRect(0, 512 - 92, 512, 92); // bottom border
    c.fillStyle = "#b3412a";
    c.fillRect(0, 512 - 100, 512, 8);
    c.fillStyle = "#9c2f1c";
    c.fillRect(0, 0, 512, 34); // valance band
    for (let x = 0; x < 512; x += 64) {
      c.beginPath();
      c.arc(x + 32, 34, 32, 0, Math.PI);
      c.fill();
    }
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

/** Roof cloth: weave with a terracotta band near the eave. */
function roofTexture(THREE: typeof T) {
  const tex = canvasTexture(THREE, 512, 256, (c) => {
    weave(c, 512, 256, "#eadcc4");
    c.fillStyle = "#9c2f1c";
    c.fillRect(0, 256 - 26, 512, 26);
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

/** Lantern light seen through the canvas: warm, brightest low in the middle of each side. */
function glowTexture(THREE: typeof T) {
  const tex = canvasTexture(THREE, 256, 256, (c) => {
    c.fillStyle = "#000";
    c.fillRect(0, 0, 256, 256);
    const g = c.createRadialGradient(128, 170, 4, 128, 170, 150);
    g.addColorStop(0, "#ffb060");
    g.addColorStop(0.5, "#5a2a0c");
    g.addColorStop(1, "#000");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

/** Doorway: a warm interior with a lantern, darker at the edges. */
function doorTexture(THREE: typeof T) {
  return canvasTexture(THREE, 128, 256, (c) => {
    const g = c.createRadialGradient(64, 120, 6, 64, 140, 130);
    g.addColorStop(0, "#fff1c4");
    g.addColorStop(0.25, "#ffb350");
    g.addColorStop(0.7, "#7a3410");
    g.addColorStop(1, "#2a0e04");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 256);
  });
}

/** Sand: warm grey-brown with grain and footprints-like dimples. */
function sandTexture(THREE: typeof T) {
  const tex = canvasTexture(THREE, 512, 512, (c) => {
    c.fillStyle = "#8f7258";
    c.fillRect(0, 0, 512, 512);
    const r = rng(3);
    for (let i = 0; i < 9000; i++) {
      const v = 90 + r() * 70;
      c.fillStyle = `rgba(${v + 30},${v + 10},${v - 15},${0.15 + r() * 0.2})`;
      c.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2);
    }
    for (let i = 0; i < 60; i++) {
      c.fillStyle = "rgba(60,40,25,0.12)";
      c.beginPath();
      c.ellipse(r() * 512, r() * 512, 6 + r() * 8, 3 + r() * 4, r() * 3, 0, Math.PI * 2);
      c.fill();
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(30, 5);
  return tex;
}

/* ───────────── Shaders ───────────── */

const NOISE = /* glsl */ `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return v; }
`;

const WATER_SHADER = {
  name: "RiverWater",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
    uSunDir: { value: null },
    uFogColor: { value: null },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorld;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
      #include <logdepthbuf_vertex>
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uFogColor;
    varying vec4 vUv;
    varying vec3 vWorld;
    #include <logdepthbuf_pars_fragment>
    ${NOISE}
    float waves(vec2 p, float t) {
      return fbm(p * 0.45 + vec2(t * 0.22, t * 0.03)) + 0.5 * noise(p * 1.9 + vec2(t * 0.65, -t * 0.1));
    }
    void main() {
      #include <logdepthbuf_fragment>
      vec2 p = vWorld.xz;
      float t = uTime;
      float e = 0.08;
      float h = waves(p, t);
      vec2 n = vec2(waves(p + vec2(e, 0.0), t) - h, waves(p + vec2(0.0, e), t) - h) / e;
      float dist = length(cameraPosition - vWorld);

      // Mirror image, displaced by the wave slope (less far away, where waves look smaller).
      vec4 uv = vUv;
      uv.xy += n * 0.55 * clamp(18.0 / dist, 0.15, 1.0) * uv.w * 0.06;
      vec3 refl = texture2DProj(tDiffuse, uv).rgb;

      vec3 N = normalize(vec3(-n.x * 0.35, 1.0, -n.y * 0.35));
      vec3 V = normalize(cameraPosition - vWorld);
      float fres = 0.12 + 0.88 * pow(1.0 - max(dot(V, vec3(0.0, 1.0, 0.0)), 0.0), 4.0);
      vec3 body = vec3(0.025, 0.03, 0.035);
      vec3 col = mix(body, refl, clamp(fres + 0.25, 0.0, 1.0));

      // Sun glints on the ripples.
      vec3 H = normalize(V + uSunDir);
      col += vec3(1.0, 0.6, 0.3) * pow(max(dot(N, H), 0.0), 260.0) * 6.0;

      // Distance haze into the dusk.
      float fog = 1.0 - exp(-pow(dist * 0.0075, 2.0));
      col = mix(col, uFogColor, fog);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w; // always at the far plane
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform float uTime;
varying vec3 vDir;
${NOISE}
void main() {
  vec3 d = normalize(vDir);
  float y = d.y;
  vec3 zen = vec3(0.025, 0.03, 0.075);
  vec3 mid = vec3(0.17, 0.09, 0.17);
  vec3 hor = vec3(1.0, 0.36, 0.12);
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.16, y));
  c = mix(c, zen, smoothstep(0.12, 0.55, y));
  // Thin clouds lit from below near the horizon.
  vec2 cp = d.xz / max(y + 0.08, 0.05);
  float cl = smoothstep(0.55, 0.85, fbm(cp * 1.4 + vec2(uTime * 0.004, 0.0)));
  c = mix(c, vec3(1.0, 0.5, 0.25) * 0.9, cl * smoothstep(0.32, 0.02, y) * 0.6);
  float s = max(dot(d, uSunDir), 0.0);
  c += vec3(1.0, 0.42, 0.14) * pow(s, 12.0) * 0.45;
  c += vec3(1.0, 0.7, 0.35) * pow(s, 120.0) * 0.7;
  c += vec3(1.0, 0.85, 0.6) * smoothstep(0.9994, 0.9997, s) * 6.0; // sun disc
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Points: embers (kind 0, from the fire), dust (kind 1, over the camp), static lights (kind 2). */
const POINTS_VERT = /* glsl */ `
attribute vec4 aSeed; // kind, s1, s2, phase
uniform float uTime;
uniform vec3 uFire;
uniform float uPixel;
varying float vAlpha;
varying float vKind;
void main() {
  vec3 p = position;
  float size;
  vKind = aSeed.x;
  if (aSeed.x < 0.5) {
    float life = 2.2 + aSeed.z * 1.6;
    float tt = mod(uTime + aSeed.w * life, life);
    float k = tt / life;
    p = uFire + vec3((aSeed.y - 0.5) * 0.5 + sin(tt * 2.6 + aSeed.y * 9.0) * 0.35 * k, tt * (0.9 + aSeed.z * 0.9), (aSeed.z - 0.5) * 0.4);
    vAlpha = (1.0 - k) * smoothstep(0.0, 0.08, k);
    size = 0.06 + aSeed.z * 0.05;
  } else if (aSeed.x < 1.5) {
    p += vec3(sin(uTime * 0.15 + aSeed.w * 6.0) * 1.2, sin(uTime * 0.21 + aSeed.w * 4.0) * 0.4, cos(uTime * 0.12 + aSeed.w * 5.0) * 0.8);
    vAlpha = 0.25 + 0.3 * (0.5 + 0.5 * sin(uTime * (0.6 + aSeed.z) + aSeed.w * 9.0));
    size = 0.05 + aSeed.y * 0.05;
  } else {
    vAlpha = 0.75 + 0.25 * sin(uTime * (1.0 + aSeed.z * 2.0) + aSeed.w * 20.0);
    size = 0.35 + aSeed.y * 0.4;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(size * uPixel / -mv.z, 1.0);
}`;

const POINTS_FRAG = /* glsl */ `
varying float vAlpha;
varying float vKind;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-r * r * 4.0) * vAlpha;
  vec3 c = vKind < 0.5 ? vec3(4.0, 1.6, 0.4) : vKind < 1.5 ? vec3(1.6, 1.15, 0.6) : vec3(5.0, 2.6, 1.0);
  gl_FragColor = vec4(c * a, a);
}`;

/** Campfire flame: a camera-facing quad with animated noise. HDR so it blooms. */
const FLAME_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FLAME_FRAG = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
${NOISE}
void main() {
  vec2 p = vUv;
  float n = fbm(vec2(p.x * 3.0, p.y * 2.0 - uTime * 2.2));
  float shape = smoothstep(0.5, 0.0, abs(p.x - 0.5) * (1.2 + p.y * 2.0)) * smoothstep(1.0, 0.1, p.y);
  float f = clamp(shape * (0.6 + n) - p.y * 0.55, 0.0, 1.0);
  vec3 c = mix(vec3(3.0, 0.7, 0.1), vec3(6.0, 4.0, 1.6), smoothstep(0.35, 0.9, f));
  gl_FragColor = vec4(c * f, f);
}`;

/** Diya flames: small HDR sprites on the water (they reflect in the mirror). */
const DIYA_VERT = /* glsl */ `
attribute float aFlick;
uniform float uPixel;
varying float vF;
void main() {
  vF = aFlick;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(0.95 * uPixel / -mv.z, 3.0);
}`;
const DIYA_FRAG = /* glsl */ `
varying float vF;
void main() {
  vec2 q = gl_PointCoord - vec2(0.5, 0.55);
  float flame = exp(-dot(q / vec2(0.06, 0.13), q / vec2(0.06, 0.13)));
  float halo = exp(-dot(q, q) * 14.0) * 0.35;
  vec3 c = vec3(6.0, 3.2, 1.1) * flame + vec3(2.0, 0.8, 0.25) * halo;
  float a = (flame + halo) * vF;
  gl_FragColor = vec4(c * a, a);
}`;

/** Colour grading after bloom (linear HDR, before the output pass tone-maps). */
const GRADE_SHADER = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
  vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c *= mix(vec3(0.9, 0.97, 1.1), vec3(1.06, 1.0, 0.9), smoothstep(0.05, 0.6, l)); // cool shadows, warm highlights
      vec2 q = vUv - 0.5;
      c *= 1.0 - dot(q, q) * 0.6;                                                   // vignette
      float g = fract(sin(dot(floor(gl_FragCoord.xy) + floor(uTime * 24.0), vec2(12.9898, 78.233))) * 43758.5453);
      c += (g - 0.5) * 0.015 * (0.4 + l);                                          // film grain
      gl_FragColor = vec4(c, 1.0);
    }`,
};

/* ───────────── Scene ───────────── */

export async function startScene3D(canvas: HTMLCanvasElement, onReady: () => void): Promise<SceneHandle | null> {
  const THREE = await import("three");
  const [{ Reflector }, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { ShaderPass }, { OutputPass }] = await Promise.all([
    import("three/addons/objects/Reflector.js"),
    import("three/addons/postprocessing/EffectComposer.js"),
    import("three/addons/postprocessing/RenderPass.js"),
    import("three/addons/postprocessing/UnrealBloomPass.js"),
    import("three/addons/postprocessing/ShaderPass.js"),
    import("three/addons/postprocessing/OutputPass.js"),
  ]);

  let renderer: T.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoft was removed in r18x; PCF is now soft-filtered

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color(0.2, 0.1, 0.09);
  scene.fog = new THREE.FogExp2(fogColor, 0.0075);

  const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 600);
  const sunDir = new THREE.Vector3(0.42, 0.035, -1).normalize();

  /* Sky */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(400, 32, 16),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: { uSunDir: { value: sunDir }, uTime: { value: 0 } },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
  );
  scene.add(sky);

  /* Light: low dusk sun behind the camp (shadow-mapped) + dusky sky light + a cool fill. */
  const sun = new THREE.DirectionalLight(0xff9a55, 2.6);
  sun.position.copy(sunDir).multiplyScalar(90).add(new THREE.Vector3(0, 9, 0));
  sun.target.position.set(0, 0, -16);
  sun.castShadow = true;
  const mobile = Math.min(window.innerWidth, window.innerHeight) < 700;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 26, bottom: -26, near: 1, far: 220 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0x6a5288, 0x3a2418, 0.9));
  const fill = new THREE.DirectionalLight(0x5a6aa0, 0.35);
  fill.position.set(-20, 15, 30);
  scene.add(fill);

  /* Water: planar mirror with the custom wave shader. */
  const water = new Reflector(new THREE.PlaneGeometry(600, 600), {
    clipBias: 0.003,
    textureWidth: Math.round(canvas.clientWidth * 0.5) || 512,
    textureHeight: Math.round(canvas.clientHeight * 0.5) || 256,
    color: 0x888888,
    shader: WATER_SHADER,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0;
  const wMat = water.material as T.ShaderMaterial;
  wMat.uniforms.uSunDir.value = sunDir;
  wMat.uniforms.uFogColor.value = fogColor;
  scene.add(water);

  /* Bank: sand (PBR, receives shadows) + a darker wet edge. */
  const sand = new THREE.Mesh(
    new THREE.BoxGeometry(260, 0.4, 30),
    new THREE.MeshStandardMaterial({ map: sandTexture(THREE), roughness: 0.97, metalness: 0, color: 0xc8b8a8 }),
  );
  sand.position.set(0, 0.12, -21);
  sand.receiveShadow = true;
  scene.add(sand);
  const wet = new THREE.Mesh(
    new THREE.BoxGeometry(260, 0.36, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 0.35, metalness: 0 }),
  );
  wet.position.set(0, 0.1, -6.2);
  wet.receiveShadow = true;
  scene.add(wet);

  /* Far bank: dark land, pontoon bridge, city lights (points). */
  const far = new THREE.Mesh(new THREE.BoxGeometry(700, 2, 20), new THREE.MeshStandardMaterial({ color: 0x140e12, roughness: 1 }));
  far.position.set(0, 0.6, -175);
  scene.add(far);
  const pontoons = new THREE.InstancedMesh(new THREE.BoxGeometry(2.2, 0.7, 4), new THREE.MeshStandardMaterial({ color: 0x1a1416, roughness: 0.8 }), 90);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 90; i++) {
    dummy.position.set(-130 + i * 2.9, 0.2, -120);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    pontoons.setMatrixAt(i, dummy.matrix);
  }
  scene.add(pontoons);

  /* ── Procedural tents (instanced) ── */
  const r = rng(42);
  type Tent = { x: number; z: number; s: number; h: number; lit: boolean };
  const tents: Tent[] = [];
  const rows = [
    { z: -9.2, gap: 5.6, from: -40, to: 40 },
    { z: -15.5, gap: 6.2, from: -44, to: 44 },
    { z: -22.5, gap: 6.8, from: -48, to: 48 },
  ];
  rows.forEach((row, ri) => {
    for (let x = row.from + (ri % 2) * row.gap * 0.5; x <= row.to; x += row.gap) {
      if (ri === 0 && Math.abs(x + 9) < 2.5) continue; // open space for the campfire
      tents.push({
        x: x + (r() - 0.5) * 1.2,
        z: row.z + (r() - 0.5) * 1.0,
        s: 1.7 + r() * 0.5,
        h: 1.7 + r() * 0.35,
        lit: r() < (ri === 0 ? 0.7 : 0.55),
      });
    }
  });
  const lit = tents.filter((t) => t.lit);
  const dim = tents.filter((t) => !t.lit);

  const wallGeo = new THREE.CylinderGeometry(1, 1, 1, 4, 1, true);
  wallGeo.rotateY(Math.PI / 4);
  wallGeo.translate(0, 0.5, 0);
  const roofGeo = new THREE.ConeGeometry(1, 1, 4, 1, true);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.translate(0, 0.5, 0);
  const wallTex = wallTexture(THREE);
  const roofTex = roofTexture(THREE);
  const glowTex = glowTexture(THREE);
  const cloth = (emissive: number) =>
    new THREE.MeshPhysicalMaterial({
      map: wallTex,
      roughness: 0.88,
      metalness: 0,
      sheen: 0.7,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color(0xffd7a8),
      emissive: new THREE.Color(0xff8a3a),
      emissiveMap: glowTex,
      emissiveIntensity: emissive,
      side: THREE.DoubleSide,
    });
  const roofMat = new THREE.MeshPhysicalMaterial({
    map: roofTex,
    roughness: 0.9,
    sheen: 0.5,
    sheenColor: new THREE.Color(0xffd7a8),
    side: THREE.DoubleSide,
  });

  const tentMeshes = (list: Tent[], emissive: number) => {
    const walls = new THREE.InstancedMesh(wallGeo, cloth(emissive), list.length);
    const roofs = new THREE.InstancedMesh(roofGeo, roofMat, list.length);
    list.forEach((t, i) => {
      dummy.position.set(t.x, 0.32, t.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(t.s, t.h, t.s);
      dummy.updateMatrix();
      walls.setMatrixAt(i, dummy.matrix);
      dummy.position.set(t.x, 0.32 + t.h, t.z);
      dummy.scale.set(t.s * 1.18, t.s * 0.85, t.s * 1.18);
      dummy.updateMatrix();
      roofs.setMatrixAt(i, dummy.matrix);
    });
    for (const m of [walls, roofs]) {
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
    }
  };
  tentMeshes(lit, 1.4);
  tentMeshes(dim, 0.12);

  // Glowing doorways on lit tents (HDR, unlit, so they bloom and reflect).
  const doorMat = new THREE.MeshBasicMaterial({ map: doorTexture(THREE), color: new THREE.Color(2.4, 1.7, 1.1), toneMapped: true });
  const doors = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), doorMat, lit.length);
  lit.forEach((t, i) => {
    dummy.position.set(t.x, 0.32 + t.h * 0.42, t.z + t.s * 0.7072 + 0.02);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(t.s * 0.55, t.h * 0.84, 1);
    dummy.updateMatrix();
    doors.setMatrixAt(i, dummy.matrix);
  });
  scene.add(doors);

  // Bamboo poles + saffron flags (every few tents) and lanterns on short poles.
  const flagTents = tents.filter((_, i) => i % 3 === 0);
  const poles = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.045, 0.06, 1, 6).translate(0, 0.5, 0),
    new THREE.MeshStandardMaterial({ color: 0x6b5236, roughness: 0.8 }),
    flagTents.length,
  );
  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0);
  flagShape.lineTo(1, -0.3);
  flagShape.lineTo(0, -0.6);
  const flags = new THREE.InstancedMesh(
    new THREE.ShapeGeometry(flagShape),
    new THREE.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0x7a2a00, emissiveIntensity: 0.35, roughness: 0.75, side: THREE.DoubleSide }),
    flagTents.length,
  );
  const flagBase: { x: number; y: number; z: number; ph: number }[] = [];
  flagTents.forEach((t, i) => {
    const px = t.x + t.s * 0.95;
    const ph = t.h + t.s * 0.85 + 2.6;
    dummy.position.set(px, 0.32, t.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, ph, 1);
    dummy.updateMatrix();
    poles.setMatrixAt(i, dummy.matrix);
    flagBase.push({ x: px, y: 0.32 + ph, z: t.z, ph: r() * 6 });
  });
  poles.castShadow = flags.castShadow = true;
  scene.add(poles, flags);

  const lanternMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 3.2, 1.2) });
  const frontLit = lit.filter((t) => t.z > -12);
  const lanterns = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 8, 6), lanternMat, frontLit.length);
  frontLit.forEach((t, i) => {
    dummy.position.set(t.x - t.s * 0.6, 1.15, t.z + t.s * 0.75);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1.3, 1);
    dummy.updateMatrix();
    lanterns.setMatrixAt(i, dummy.matrix);
  });
  scene.add(lanterns);

  // A few real point lights from the brightest tents (others glow via emissive + bloom).
  const warm = (x: number, z: number, i = 2.2) => {
    const l = new THREE.PointLight(0xff9240, i, 9, 2);
    l.position.set(x, 1.1, z);
    scene.add(l);
    return l;
  };
  frontLit.filter((_, i) => i % 4 === 1).slice(0, 4).forEach((t) => warm(t.x, t.z + t.s));

  /* Campfire: logs, flame quad, flickering light, embers. */
  const fireAt = new THREE.Vector3(-9, 0.35, -8.6);
  const logs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.07, 0.9, 6), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 1 }), 4);
  for (let i = 0; i < 4; i++) {
    dummy.position.copy(fireAt);
    dummy.rotation.set(Math.PI / 2.3, (i * Math.PI) / 2, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    logs.setMatrixAt(i, dummy.matrix);
  }
  scene.add(logs);
  const flameMat = new THREE.ShaderMaterial({
    vertexShader: FLAME_VERT,
    fragmentShader: FLAME_FRAG,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const flame = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.3), flameMat);
  flame.position.copy(fireAt).add(new THREE.Vector3(0, 0.6, 0));
  scene.add(flame);
  const fireLight = warm(fireAt.x, fireAt.z + 0.3, 6);
  fireLight.position.y = 0.9;
  fireLight.distance = 14;

  /* Particles: embers + dust + far lights (one Points, one draw call). */
  const EMBERS = 70, DUST = 90, BRIDGE = 110, CITY = 260;
  const total = EMBERS + DUST + BRIDGE + CITY;
  const pos = new Float32Array(total * 3);
  const seed = new Float32Array(total * 4);
  for (let i = 0; i < total; i++) {
    let kind = 0;
    if (i >= EMBERS) kind = 1;
    if (i >= EMBERS + DUST) kind = 2;
    seed.set([kind, r(), r(), r()], i * 4);
    if (kind === 1) pos.set([(r() - 0.5) * 70, 1 + r() * 6, -8 - r() * 16], i * 3);
    else if (i < EMBERS + DUST + BRIDGE) pos.set([-130 + (i - EMBERS - DUST) * 2.4, 1.0, -119], i * 3);
    else if (kind === 2) pos.set([(r() - 0.5) * 600, 1.2 + r() * 3.5, -168 - r() * 30], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
  const pMat = new THREE.ShaderMaterial({
    vertexShader: POINTS_VERT,
    fragmentShader: POINTS_FRAG,
    uniforms: { uTime: { value: 0 }, uFire: { value: fireAt.clone().add(new THREE.Vector3(0, 0.5, 0)) }, uPixel: { value: 600 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  scene.add(points);

  /* Diyas drifting on the water: instanced bowls + flame sprites (reflected by the mirror). */
  const DIYAS = 16;
  const diyaState = Array.from({ length: DIYAS }, () => ({ x: (r() - 0.5) * 50, z: -4.6 + r() * 11, ph: r() * 6, sp: 0.25 + r() * 0.35 }));
  const bowlGeo = new THREE.SphereGeometry(0.16, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const bowls = new THREE.InstancedMesh(bowlGeo, new THREE.MeshStandardMaterial({ color: 0x3a2410, roughness: 0.9 }), DIYAS);
  scene.add(bowls);
  const dPos = new Float32Array(DIYAS * 3);
  const dFlick = new Float32Array(DIYAS);
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
  dGeo.setAttribute("aFlick", new THREE.BufferAttribute(dFlick, 1));
  const dMat = new THREE.ShaderMaterial({
    vertexShader: DIYA_VERT,
    fragmentShader: DIYA_FRAG,
    uniforms: { uPixel: { value: 600 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const diyaFlames = new THREE.Points(dGeo, dMat);
  diyaFlames.frustumCulled = false;
  scene.add(diyaFlames);

  /* Post: bloom + grading + output (tone mapping, sRGB). */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.5, 1.0);
  composer.addPass(bloom);
  const grade = new ShaderPass(GRADE_SHADER);
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  /* Sizing + camera framing (wider view and further back on portrait screens). */
  let quality = 1;
  const resize = () => {
    const w = Math.max(2, canvas.clientWidth);
    const h = Math.max(2, canvas.clientHeight);
    const pr = Math.min(window.devicePixelRatio || 1, 1.25) * quality;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 1 ? 52 : aspect < 1.6 ? 42 : 34;
    camera.updateProjectionMatrix();
    const ppx = h * pr / (2 * Math.tan((camera.fov * Math.PI) / 360));
    pMat.uniforms.uPixel.value = ppx;
    dMat.uniforms.uPixel.value = ppx;
    water.getRenderTarget().setSize(Math.round(w * pr * 0.5), Math.round(h * pr * 0.5));
  };

  const flagQ = new THREE.Quaternion();
  const draw = (t: number) => {
    // Gentle hand-held drift.
    camera.position.set(Math.sin(t * 0.07) * 0.35, 1.55 + Math.sin(t * 0.11) * 0.06, 15);
    camera.lookAt(Math.sin(t * 0.05) * 0.4, 2.05, -12);

    wMat.uniforms.uTime.value = t;
    (sky.material as T.ShaderMaterial).uniforms.uTime.value = t;
    flameMat.uniforms.uTime.value = t;
    pMat.uniforms.uTime.value = t;
    grade.uniforms.uTime.value = t;

    flame.quaternion.copy(camera.quaternion);
    fireLight.intensity = 5 + Math.sin(t * 11) * 0.8 + Math.sin(t * 17.3) * 0.6 + Math.sin(t * 5.1) * 0.5;

    flagBase.forEach((f, i) => {
      dummy.position.set(f.x, f.y, f.z);
      flagQ.setFromEuler(new THREE.Euler(0, Math.sin(t * 1.6 + f.ph) * 0.35 + 0.2, Math.sin(t * 2.3 + f.ph) * 0.05));
      dummy.quaternion.copy(flagQ);
      dummy.scale.set(1.3, 1.3, 1);
      dummy.updateMatrix();
      flags.setMatrixAt(i, dummy.matrix);
    });
    flags.instanceMatrix.needsUpdate = true;

    diyaState.forEach((d, i) => {
      let x = d.x + t * d.sp;
      x = ((((x + 30) % 60) + 60) % 60) - 30;
      const y = 0.04 + Math.sin(t * 1.3 + d.ph) * 0.02;
      dummy.position.set(x, y, d.z);
      dummy.rotation.set(Math.sin(t * 1.1 + d.ph) * 0.08, 0, Math.cos(t * 0.9 + d.ph) * 0.08);
      dummy.scale.set(1, 0.45, 1);
      dummy.updateMatrix();
      bowls.setMatrixAt(i, dummy.matrix);
      dPos.set([x, y + 0.09, d.z], i * 3);
      dFlick[i] = 0.8 + 0.12 * Math.sin(t * 9 + d.ph * 7) + 0.08 * Math.sin(t * 14 + d.ph * 3);
    });
    bowls.instanceMatrix.needsUpdate = true;
    dGeo.attributes.position.needsUpdate = true;
    dGeo.attributes.aFlick.needsUpdate = true;

    composer.render();
  };

  let raf = 0;
  let playing = false;
  let elapsed = 0;
  let last = performance.now();
  let slow = 0;
  let ready = false;

  const frame = (now: number) => {
    const dt = now - last;
    last = now;
    elapsed += Math.min(dt / 1000, 0.1);
    if (dt > 30) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 45 && quality > 0.55) {
      quality *= 0.8;
      slow = 0;
      resize();
    }
    draw(elapsed);
    raf = requestAnimationFrame(frame);
  };

  const ro = new ResizeObserver(() => {
    resize();
    if (!playing) draw(elapsed);
  });
  ro.observe(canvas);

  const onLost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    canvas.style.opacity = "0";
  };
  canvas.addEventListener("webglcontextlost", onLost);

  resize();
  draw(0);
  if (!ready) {
    ready = true;
    onReady();
  }

  return {
    setPlaying(on) {
      if (on === playing) return;
      playing = on;
      cancelAnimationFrame(raf);
      if (on) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        draw(elapsed);
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      scene.traverse((o) => {
        const m = o as T.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        for (const mat of mats) {
          for (const v of Object.values(mat as unknown as Record<string, unknown>)) {
            if (v && typeof v === "object" && "isTexture" in v) (v as T.Texture).dispose();
          }
          mat.dispose();
        }
      });
      water.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
