import type { CarouselCardItem } from '../ds/DesignSystemComponents';

export type WarpPose = [number, number, number]; // [x, zBehind, yawRad]

export const WARP_FOCAL = 734.103;
export const warpMod = (a: number, n: number): number => ((a % n) + n) % n;

export const STAGE_CW = 306; // 306 / 360 = 85% of phone screen width
export const STAGE_CH = 176;
export const STAGE_CR = 18;
export const STAGE_WIDTH_UNITS = 360;
export const FLARE_START_U = 166; // leaves 16px clean gap after center card (±153)
export const FLARE_END_U = 180; // outer edge of 360px stage

/**
 * Backside 3D tilt + curved recession pose:
 * - Center card (q=0) sits crisp at 85% width ([-153, +153]).
 * - Adjacent cards sit cleanly on the backside (z: 0 -> 108) with a 33deg tilt
 *   (psi: 0 -> ±0.58 rad) and 16px separation, curving smoothly into the edges
 *   without ever jutting forward toward the viewer.
 */
export function mobileWarpPoseAt(q0: number): WarpPose {
  const s = q0 < 0 ? -1 : 1;
  const a = Math.abs(q0);
  if (a <= 0.0001) return [0, 0, 0];

  if (a <= 1.0) {
    const ease = a * a * (3 - 2 * a);
    const x = s * (297 * Math.pow(a, 0.92));
    const z = 108 * ease;
    const psi = s * (0.58 * Math.pow(a, 0.9));
    return [x, z, psi];
  }

  const d = a - 1.0;
  const x = s * (297 + 140 * d);
  const z = 108 + 140 * d;
  const psi = s * Math.min(Math.PI * 0.65, 0.58 + 0.45 * d);
  return [x, z, psi];
}

function parseHexOrRgb(c: string, fallback: [number, number, number] = [37, 99, 235]): [number, number, number] {
  const s = (c || '').trim();
  const hex = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = h.split('').map((x) => x + x).join('');
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (rgb) {
    const p = rgb[1].split(/[ ,/]+/).filter(Boolean).map((x) => parseFloat(x));
    return [p[0] || 0, p[1] || 0, p[2] || 0];
  }
  return fallback;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * Paint a Tallybridge debit/pot/virtual card onto an offscreen canvas at high DPI
 * so WebGL2 can project, warp, and apply chromatic lens flare to the real card design.
 */
export function paintTallybridgeCard(
  cv: HTMLCanvasElement,
  card: CarouselCardItem,
  brandColorCss: string,
  loadedImages: Map<string, HTMLImageElement>,
) {
  const w = cv.width;
  const h = cv.height;
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  const k = w / STAGE_CW;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.setTransform(k, 0, 0, k, 0, 0);

  const isLight = Boolean(card.lightSurface) && !card.frozen;
  const fg = card.frozen ? '#F1F5F9' : isLight ? '#151A22' : '#F4F6FA';
  const [br, bg, bb] = parseHexOrRgb(brandColorCss, [37, 99, 235]);

  // 1. Base surface
  if (card.frozen) {
    const g = ctx.createLinearGradient(0, 0, STAGE_CW, STAGE_CH);
    g.addColorStop(0, '#1E2430');
    g.addColorStop(1, '#11151E');
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = isLight ? '#f8fafc' : '#0e131f';
  }
  ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);

  // 2. Partner Card Art + Brand Tint (mirrors CardArtLayers grayscale + --card-art-tint)
  if (!card.frozen) {
    const artKey =
      card.designStyle === 'silk'
        ? '/cards/card-cobalt.png'
        : isLight
        ? '/cards/card-glass-light.png'
        : '/cards/card-glass-dark.png';
    const img =
      loadedImages.get(artKey) ||
      (card.backgroundImage ? loadedImages.get(card.backgroundImage) : undefined);

    if (card.designStyle === 'ripple') {
      // Mirrors .tb-card-art-ripple
      const rg = ctx.createRadialGradient(STAGE_CW * 0.78, STAGE_CH * 0.25, 4, STAGE_CW * 0.78, STAGE_CH * 0.25, 150);
      rg.addColorStop(0, `rgba(${br}, ${bg}, ${bb}, ${isLight ? 0.48 : 0.62})`);
      rg.addColorStop(0.55, `rgba(${br}, ${bg}, ${bb}, ${isLight ? 0.16 : 0.24})`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);

      ctx.save();
      ctx.strokeStyle = isLight ? `rgba(${br}, ${bg}, ${bb}, 0.28)` : 'rgba(255,255,255,0.20)';
      ctx.lineWidth = 1.3;
      for (const r of [24, 44, 66, 90]) {
        ctx.beginPath();
        ctx.arc(STAGE_CW * 0.78, STAGE_CH * 0.25, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(STAGE_CW / iw, STAGE_CH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (STAGE_CW - dw) * (card.designStyle === 'silk' ? 0.3 : 0.5);
      const dy = (STAGE_CH - dh) * 0.22;
      ctx.filter = 'grayscale(1) contrast(1.06)';
      ctx.globalAlpha = isLight ? 0.88 : 0.92;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    } else {
      const rg = ctx.createRadialGradient(STAGE_CW * 0.72, STAGE_CH * 0.28, 8, STAGE_CW * 0.65, STAGE_CH * 0.35, 160);
      rg.addColorStop(0, `rgba(${br}, ${bg}, ${bb}, 0.55)`);
      rg.addColorStop(1, `rgba(${br}, ${bg}, ${bb}, 0.05)`);
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);
    }

    // Apply exact partner brand tint (--card-art-tint) over grayscale artwork
    ctx.save();
    ctx.globalCompositeOperation = 'color';
    ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, 0.92)`;
    ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = isLight ? 'multiply' : 'soft-light';
    ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${isLight ? 0.28 : 0.42})`;
    ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);
    ctx.restore();

    // Bottom legibility fade
    const fade = ctx.createLinearGradient(0, STAGE_CH * 0.35, 0, STAGE_CH);
    if (isLight) {
      fade.addColorStop(0, 'rgba(248, 250, 252, 0)');
      fade.addColorStop(0.55, 'rgba(248, 250, 252, 0.72)');
      fade.addColorStop(1, 'rgba(248, 250, 252, 0.94)');
    } else {
      fade.addColorStop(0, 'rgba(11, 15, 25, 0)');
      fade.addColorStop(0.55, 'rgba(11, 15, 25, 0.72)');
      fade.addColorStop(1, 'rgba(11, 15, 25, 0.94)');
    }
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, STAGE_CW, STAGE_CH);
  }

  // Subtle inner rim stroke
  ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.20)';
  ctx.lineWidth = 1.2;
  drawRoundedRectPath(ctx, 0.6, 0.6, STAGE_CW - 1.2, STAGE_CH - 1.2, STAGE_CR - 0.6);
  ctx.stroke();

  const font =
    '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  const mono = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

  // 3. Top row pills
  const pillBg = isLight ? 'rgba(255, 255, 255, 0.80)' : 'rgba(11, 15, 25, 0.60)';
  const pillBorder = isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.18)';

  const drawPill = (text: string, x: number, y: number, alignRight = false, fontSize = 10, weight = 700) => {
    ctx.font = `${weight} ${fontSize}px ${font}`;
    const tw = ctx.measureText(text).width;
    const pw = tw + 14;
    const ph = 18;
    const px = alignRight ? x - pw : x;
    ctx.fillStyle = pillBg;
    ctx.strokeStyle = pillBorder;
    ctx.lineWidth = 1;
    drawRoundedRectPath(ctx, px, y, pw, ph, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textBaseline = 'middle';
    ctx.fillText(text, px + 7, y + ph / 2 + 0.5);
  };

  drawPill(card.subtitle, 14, 13, false, 9.5, 700);
  const netLabel = card.frozen ? 'FROZEN' : card.network === 'VISA' ? 'VISA' : '●●';
  drawPill(netLabel, STAGE_CW - 14, 13, true, 10, 800);

  // 4. Bottom content
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 12px ${font}`;
  ctx.fillStyle = isLight ? 'rgba(21, 26, 34, 0.86)' : 'rgba(244, 246, 250, 0.88)';
  ctx.fillText(card.label, 14, STAGE_CH - 38);

  if (card.amount) {
    ctx.font = `700 20px ${font}`;
    ctx.fillStyle = fg;
    ctx.fillText(card.amount, 14, STAGE_CH - 14);
  } else {
    // Virtual / Locked dark/light badge
    const badgeLabel = card.frozen ? 'Locked' : 'Virtual';
    ctx.font = `700 10px ${font}`;
    const bw = ctx.measureText(badgeLabel).width + 14;
    ctx.fillStyle = isLight ? '#151A22' : '#ffffff';
    drawRoundedRectPath(ctx, 14, STAGE_CH - 28, bw, 17, 8.5);
    ctx.fill();
    ctx.fillStyle = isLight ? '#ffffff' : '#111318';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeLabel, 21, STAGE_CH - 19.5);

    ctx.textBaseline = 'middle';
    ctx.font = `700 12px ${mono}`;
    ctx.fillStyle = fg;
    ctx.fillText(`•••• ${card.last4}`, 14 + bw + 7, STAGE_CH - 19);

    ctx.font = `600 11.5px ${mono}`;
    ctx.fillStyle = isLight ? 'rgba(21, 26, 34, 0.78)' : 'rgba(244, 246, 250, 0.78)';
    ctx.textAlign = 'right';
    ctx.fillText(card.expiry, STAGE_CW - 14, STAGE_CH - 19);
    ctx.textAlign = 'left';
  }
}

/* ------------------------------------------------------------------ */
/* WebGL2 Shader (Transparent background + wide-lens water-flow warp) */
/* ------------------------------------------------------------------ */

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform vec4 uPose[6];
uniform vec3 uGlowCol;
uniform float uWarp;
uniform vec2 uFlare;
out vec4 outColor;

const float F = ${WARP_FOCAL.toFixed(2)};
const float CW = ${STAGE_CW.toFixed(1)};
const float CH = ${STAGE_CH.toFixed(1)};
const float CR = ${STAGE_CR.toFixed(1)};

float refLensH(float a){
  if (a <= 232.0) return a;
  float k[9] = float[9](232.0, 238.0, 245.0, 253.0, 262.0, 275.0, 295.0, 325.0, 360.0);
  float d[9] = float[9](1.1759, 1.0671, 1.0156, 1.0965, 0.6487, 0.2700, -0.1991, -0.4782, -0.0318);
  float s = 232.0;
  for (int i = 0; i < 8; i++){
    if (a <= k[i]) break;
    float x = min(a, k[i+1]);
    float t = (x - k[i]) / (k[i+1] - k[i]);
    s += (x - k[i]) * mix(1.0, mix(d[i], d[i+1], t * 0.5), uWarp);
  }
  if (a > 360.0) s += (a - 360.0) * mix(1.0, d[8], uWarp);
  return s;
}

float mapToRef(float a){
  float scale = (360.0 - 232.0) / max(1.0, uFlare.y - uFlare.x);
  return 232.0 + (a - uFlare.x) * scale;
}

float lensH(float a){
  if (a <= uFlare.x) return a;
  float scale = (360.0 - 232.0) / max(1.0, uFlare.y - uFlare.x);
  return uFlare.x + (refLensH(mapToRef(a)) - 232.0) / scale;
}

float lensS(float a){
  if (a <= uFlare.x) return 1.0;
  float fa = mapToRef(a);
  float t = clamp((fa - 262.0) / 93.0, 0.0, 2.0);
  return 1.0 + uWarp * (0.48 * pow(t, 1.45) + 0.06 * smoothstep(320.0, 360.0, fa));
}

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

vec4 shadeCard(vec4 pose, vec2 ps, float fx, float fy, out float depth){
  depth = 1e9;
  if (pose.w < 0.0) return vec4(0.0);
  float k = ps.x / F;
  float c = cos(pose.z), sn = sin(pose.z);
  float den = sn * k - c;
  if (abs(den) < 1e-5) return vec4(0.0);
  float A = pose.x, B = F + pose.y;
  float s = (A - B * k) / den;
  float t = B + s * sn;
  if (t < 4.0) return vec4(0.0);
  float y = t * ps.y / F;
  float dsdk = (B * c - A * sn) / (den * den);
  float fs = min(abs(dsdk / F) * fx, 48.0);
  float fyc = min(t / F * fy, 48.0);
  vec2 p = vec2(s, y);
  float d = sdRound(p, vec2(CW, CH) * 0.5, CR);
  vec2 q = abs(p) - vec2(CW, CH) * 0.5 + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fs * n.x, fyc * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(s / CW + 0.5, 0.5 - y / CH);
  vec4 tex = textureGrad(uTex, vec3(uv, pose.w), vec2(fs / CW, 0.0), vec2(0.0, fyc / CH));
  depth = t;
  return vec4(tex.rgb, 1.0) * cov;
}

vec4 scene(vec2 ps, float fx, float fy){
  vec4 col[4];
  float dep[4];
  for (int i = 0; i < 4; i++) col[i] = shadeCard(uPose[i], ps, fx, fy, dep[i]);
  for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
      if (j < 3 - i && dep[j] > dep[j+1]) {
        float td = dep[j]; dep[j] = dep[j+1]; dep[j+1] = td;
        vec4 tc = col[j]; col[j] = col[j+1]; col[j+1] = tc;
      }
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++) acc += (1.0 - acc.a) * col[i];
  return acc;
}

float glowBandAlpha(vec2 pu, float halfH){
  // Keep glow comfortably inside the 248px stage so it fades to 0 before the top/bottom edges
  float bandY = min(halfH - 22.0, 96.0);
  float dy = min(abs(bandY - pu.y), abs(pu.y + bandY));
  if (dy > 26.0) return 0.0;
  float edgeFade = smoothstep(halfH, halfH - 12.0, abs(pu.y));
  float ex = exp(-pow(abs(pu.x) / 118.0, 2.6));
  float ey = exp(-pow(dy / 12.0, 2.2));
  return 0.24 * ex * ey * edgeFade;
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 pu = (fc - 0.5 * uRes) / uUnit;
  float halfH = 0.5 * uRes.y / uUnit;
  float au = min(abs(pu.x), uFlare.y);
  float px = 1.0 / uUnit;
  float gA = glowBandAlpha(pu, halfH);

  if (au < uFlare.x || uWarp <= 0.0) {
    vec4 c = scene(pu, px, px);
    vec3 rgb = c.rgb + (1.0 - c.a) * (uGlowCol * gA);
    float a = clamp(c.a + (1.0 - c.a) * gA, 0.0, 1.0);
    outColor = vec4(rgb, a);
    return;
  }

  float fa = mapToRef(au);
  float S0 = lensS(au);
  float sg = pu.x < 0.0 ? -1.0 : 1.0;
  float blur = 1.0 + 20.0 * pow(smoothstep(238.0, 345.0, fa), 1.5) * uWarp;
  float fyb = 1.0 + 11.0 * smoothstep(275.0, 355.0, fa) * uWarp;
  float gain = 1.0 + 0.16 * smoothstep(280.0, 350.0, fa) * uWarp;
  float edgeMix = smoothstep(240.0, 352.0, fa) * uWarp;

  // Unified lens-warped sample so zero stray green can ever separate from the card
  float hBase = lensH(au);
  float hBase0 = lensH(au - 0.35);
  float hBase1 = lensH(au + 0.35);
  float fxBase = px * max(abs(hBase1 - hBase0), 0.02) * blur;
  vec4 cBase = scene(vec2(sg * hBase, pu.y / S0), fxBase, px / S0 * fyb);
  cBase.rgb = min(cBase.rgb * gain, vec3(cBase.a));

  // Match the outer water-flowing edge glow to the active brand / incoming card color (uGlowCol)
  vec3 tintedRgb = mix(cBase.rgb, uGlowCol * cBase.a, edgeMix * 0.55);
  vec3 finalRgb = tintedRgb + (1.0 - cBase.a) * (uGlowCol * gA);
  float finalA = clamp(cBase.a + (1.0 - cBase.a) * gA, 0.0, 1.0);
  outColor = vec4(finalRgb, finalA);
}`;

export interface WarpGLState {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  tex: WebGLTexture;
  loc: Record<string, WebGLUniformLocation | null>;
  layers: number;
}

export function createWarpGL(canvas: HTMLCanvasElement): WarpGLState | null {
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(prog));
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  if (!tex) return null;
  const loc: Record<string, WebGLUniformLocation | null> = {};
  for (const n of ['uTex', 'uRes', 'uUnit', 'uPose', 'uGlowCol', 'uWarp', 'uFlare']) {
    loc[n] = gl.getUniformLocation(prog, n);
  }
  return { gl, prog, tex, loc, layers: 0 };
}

export function uploadWarpCardTextures(st: WarpGLState, canvases: HTMLCanvasElement[]) {
  if (!canvases.length) return;
  const { gl, tex } = st;
  const w = canvases[0].width;
  const h = canvases[0].height;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, w, h, canvases.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  canvases.forEach((cv, i) => {
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv);
  });
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  st.layers = canvases.length;
}

export function renderWarpGL(
  st: WarpGLState,
  W: number,
  H: number,
  unit: number,
  poseArr: Float32Array,
  brandColorCss: string,
  warp: number,
  flareStart = FLARE_START_U,
  flareEnd = FLARE_END_U,
) {
  const { gl, prog, loc, tex } = st;
  const [gr, gg, gb] = parseHexOrRgb(brandColorCss, [58, 210, 255]);
  gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(prog);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.uniform1i(loc.uTex, 0);
  gl.uniform2f(loc.uRes, W, H);
  gl.uniform1f(loc.uUnit, unit);
  gl.uniform4fv(loc.uPose, poseArr);
  gl.uniform3f(loc.uGlowCol, gr / 255, gg / 255, gb / 255);
  gl.uniform1f(loc.uWarp, warp);
  gl.uniform2f(loc.uFlare, flareStart, flareEnd);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
