// Small WebGL2 runner: sizing, pointer, adaptive quality and clean-up.
export type Frame = { w: number; h: number; t: number; dt: number; mx: number; my: number; active: number };
export type Scene = { resize?: (w: number, h: number, quality: number) => void; frame: (f: Frame) => void };

export const QUAD = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;

export function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
  const cache: Record<string, WebGLUniformLocation | null> = {};
  return { p, u: (n: string) => (cache[n] ??= gl.getUniformLocation(p, n)) };
}

export function texture(gl: WebGL2RenderingContext, filter: number = gl.LINEAR) {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

export function upload(gl: WebGL2RenderingContext, t: WebGLTexture, c: HTMLCanvasElement) {
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}

export function canvas2d(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return { c, x: c.getContext("2d", { willReadFrequently: true })! };
}

export const FONT = "Montserrat, Arial, sans-serif";

// The two headline words, set as large as the space allows. Shared so the
// drawn headline sits in the same place in every scene that needs it.
export function headline(x: CanvasRenderingContext2D, w: number, h: number, top: number, color: string) {
  x.font = `900 100px ${FONT}`;
  const size = Math.min((w * 0.9) / (x.measureText("DECISIONS").width / 100), h * 0.3);
  x.font = `900 ${size}px ${FONT}`;
  x.fillStyle = color;
  x.textBaseline = "alphabetic";
  const left = (w - x.measureText("DECISIONS").width) / 2;
  const y = h * top + size * 0.72;
  x.fillText("DATA", left, y);
  x.fillText("DECISIONS", left, y + size * 0.84);
  return { size, left, y, base: y + size * 0.84 };
}

export function run(canvas: HTMLCanvasElement, maxDpr: number, make: (gl: WebGL2RenderingContext) => Scene) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("WebGL2 is not available in this browser.");
  const scene = make(gl);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let quality = 1;
  let raf = 0;
  let last = performance.now();
  const born = last;
  let onScreen = true;
  let t = 0;
  let slow = 0;
  let count = 0;
  let mark = last;
  const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, seen: -1e9, active: 0 };

  const size = () => {
    const b = canvas.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, maxDpr) * quality;
    canvas.width = Math.max(2, Math.round(b.width * d));
    canvas.height = Math.max(2, Math.round(b.height * d));
    scene.resize?.(canvas.width, canvas.height, quality);
  };
  const draw = (dt: number) => {
    const k = 1 - Math.exp(-dt * 7);
    ptr.x += (ptr.tx - ptr.x) * k;
    ptr.y += (ptr.ty - ptr.y) * k;
    ptr.active += ((performance.now() - ptr.seen < 2500 ? 1 : 0) - ptr.active) * (1 - Math.exp(-dt * 3));
    scene.frame({ w: canvas.width, h: canvas.height, t, dt, mx: ptr.x, my: ptr.y, active: ptr.active });
  };
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const raw = (now - last) / 1000;
    last = now;
    if (document.hidden || !onScreen) return;
    const dt = Math.max(0, Math.min(raw, 0.05));
    t += dt;
    draw(dt);
    count += 1;
    if (now - mark > 1000) {
      const fps = (count * 1000) / (now - mark);
      canvas.dataset.fps = `${Math.round(fps)} @${quality.toFixed(2)}`;
      // Page load itself is slow, so the first seconds do not count.
      slow = fps < 42 && now - born > 2500 ? slow + 1 : 0;
      if (slow >= 2 && quality > 0.4) {
        quality *= 0.78;
        slow = 0;
        size();
      }
      count = 0;
      mark = now;
    }
  };
  const settle = () => {
    for (let i = 0; i < 400; i++) t += 0.03;
    for (let i = 0; i < 60; i++) draw(0.03);
  };
  const onMove = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    ptr.tx = (e.clientX - b.left) / b.width;
    ptr.ty = 1 - (e.clientY - b.top) / b.height;
    ptr.seen = performance.now();
  };
  const onResize = () => {
    size();
    if (still) settle();
  };
  size();
  if (still) settle();
  else {
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove);
  }
  window.addEventListener("resize", onResize);
  // Nothing is drawn while the canvas is scrolled out of view.
  const io = new IntersectionObserver((seen) => (onScreen = seen[seen.length - 1].isIntersecting));
  io.observe(canvas);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
