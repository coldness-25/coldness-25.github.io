import { program, run } from "./gl";

// One swarm, four states: raw data, a table, a model and a decision.
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 a; layout(location=1) in vec3 ca; layout(location=2) in vec3 b; layout(location=3) in vec3 cb; layout(location=4) in vec4 r;
uniform float T,E,na,nb,S,A; uniform vec2 V,M,Off; out vec3 c; out float al;
vec3 flow(vec3 p,float t){ return vec3(sin(p.y*1.7+t)+cos(p.z*1.3-t*.7),sin(p.z*1.9+t*.8)+cos(p.x*1.5+t*.6),sin(p.x*1.6-t*.9)+cos(p.y*1.4+t)); }
void main(){
  float e=clamp(E*1.7-r.x*.7,0.,1.); e=e*e*(3.-2.*e);
  vec3 p=mix(a,b,e); float mid=sin(e*3.14159);
  float n=mix(na,nb,e);
  p+=flow(p*1.1+r.yzw*.6,T*.5)*(n*.16+mid*.34)+flow(p*3.+r.wyz,T)*(n*.04+.004);
  float an=sin(T*.16)*.42+.35+mid*.5; float cs=cos(an), sn=sin(an);
  p.xz=mat2(cs,-sn,sn,cs)*p.xz;
  float ti=.24; p.yz=mat2(cos(ti),sin(ti),-sin(ti),cos(ti))*p.yz;
  float z=5.2-p.z; vec2 q=p.xy*S/z*2.3+Off;
  vec2 asp=vec2(V.y/V.x,1.); vec2 d=q-M/asp; float l=length(d);
  q+=d/max(l,.02)*.17*A*exp(-l*l*26.);
  gl_Position=vec4(q*asp,0.,1.);
  float px=V.y/900.;
  gl_PointSize=max(1.,(1.9+r.w*2.3)*px*(4.6/z)*(S*.55+.5));
  c=mix(ca,cb,e)*(1.+mid*.5); al=(.62+.8*r.z)*smoothstep(8.6,3.6,z);
}`;
const FS = `#version 300 es
precision highp float; in vec3 c; in float al; out vec4 o;
void main(){ float d=length(gl_PointCoord-.5); o=vec4(c*al*smoothstep(.5,.12,d),1.); }`;

type RGB = [number, number, number];
const cream: RGB = [0.95, 0.91, 0.84], gold: RGB = [0.94, 0.76, 0.28], coral: RGB = [1, 0.36, 0.15], blue: RGB = [0.36, 0.56, 0.9], sage: RGB = [0.5, 0.72, 0.5];
const cats = [cream, gold, coral, blue, sage];
const R = Math.random;
const dim = (c: RGB, k: number): RGB => [c[0] * k, c[1] * k, c[2] * k];

function shapes(n: number) {
  const make = (f: (i: number) => [number, number, number, RGB]) => {
    const d = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const [x, y, z, c] = f(i);
      d.set([x, y, z, ...c], i * 6);
    }
    return d;
  };
  const raw = make(() => {
    const u = R() * 2 - 1, a = R() * 6.283, r = 1.75 * Math.cbrt(R()) * (0.75 + 0.35 * R()), s = Math.sqrt(1 - u * u);
    return [r * s * Math.cos(a) * 1.25, r * u * 0.95, r * s * Math.sin(a), cats[(R() * 5) | 0]];
  });
  const table = make(() => {
    const sheet = (R() * 3) | 0, col = (R() * 7) | 0, row = (R() * 11) | 0, edge = R() < 0.42;
    let x = R(), y = R();
    if (edge) (R() < 0.5 ? (x = Math.round(x)) : (y = Math.round(y)));
    const c = row === 0 ? gold : dim(cats[[0, 3, 0, 4, 0, 2, 0][col]], edge ? 0.9 : 0.5);
    return [(col + 0.07 + x * 0.86) * 0.46 - 1.61, 1.35 - (row + 0.1 + y * 0.8) * 0.245, (sheet - 1) * 0.85, dim(c, 1 - sheet * -0.0 - (2 - sheet) * 0.22)];
  });
  const model = make(() => {
    const i = (R() * 9) | 0, j = (R() * 6) | 0;
    const h = 0.18 + 2.1 * Math.exp(-((i - 6.2) ** 2) / 9 - (j - 2.4) ** 2 / 5) + 0.16 * ((i * 7 + j * 3) % 5) * 0.4;
    const f = R();
    let x = R(), z = R(), y = R();
    if (f < 0.3) y = 1;
    else if (f < 0.65) x = Math.round(x);
    else z = Math.round(z);
    const k = h / 2.4;
    const c: RGB = [blue[0] + (gold[0] - blue[0]) * k, blue[1] + (gold[1] - blue[1]) * k, blue[2] + (gold[2] - blue[2]) * k];
    return [(i + x * 0.74) * 0.4 - 1.75, y * h - 1.1, (j + z * 0.74) * 0.42 - 1.2, dim(c, 0.28 + 0.4 * y)];
  });
  // A decision tree with one route taken.
  const chosen = [0, 1, 2, 5, 11, 22];
  const node = (l: number, k: number): [number, number, number] => {
    const m = 2 ** l, u = m === 1 ? 0 : (k + 0.5) / m - 0.5;
    return [l * 0.72 - 1.8, u * 3.1 * Math.min(1, 0.35 + l * 0.15), Math.sin(k * 2.4 + l) * 0.42 * Math.min(1, l / 2)];
  };
  const tree = make(() => {
    const hot = R() < 0.44;
    const l = 1 + ((R() * 5) | 0);
    const k = hot ? chosen[l] : (R() * 2 ** l) | 0;
    const A = node(l - 1, k >> 1), B = node(l, k);
    const ball = R() < 0.3;
    const t = ball ? 1 : R(), s = t * t * (3 - 2 * t);
    const last = hot && l === 5;
    const g = (ball ? (last ? 0.27 : hot ? 0.085 : 0.05) : hot ? 0.02 : 0.008) * Math.cbrt(R());
    const a = R() * 6.283, u = R() * 2 - 1, q = Math.sqrt(1 - u * u);
    return [A[0] + (B[0] - A[0]) * t + g * q * Math.cos(a), A[1] + (B[1] - A[1]) * s + g * u, A[2] + (B[2] - A[2]) * s + g * q * Math.sin(a), hot ? (last && ball ? gold : dim(coral, 0.34)) : dim(cream, 0.2)];
  });
  return [raw, table, model, tree];
}

export const swarm = (canvas: HTMLCanvasElement, onStage?: (n: number) => void) =>
  run(canvas, 2, (gl) => {
    const n = innerWidth < 800 ? 34000 : 90000;
    const pr = program(gl, VS, FS);
    const buffers = shapes(n).map((d) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      return b;
    });
    const rnd = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, rnd);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(n * 4).map(() => R()), gl.STATIC_DRAW);
    const attr = (loc: number, size: number, stride: number, off: number) => {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
    };
    let stage = -1;
    const HOLD = 3.2, MOVE = 2.2;
    return {
      frame({ w, h, t, mx, my, active }) {
        const cyc = t / (HOLD + MOVE), s = Math.floor(cyc) % 4, into = (cyc % 1) * (HOLD + MOVE);
        const e = Math.max(0, (into - HOLD) / MOVE), next = (s + 1) % 4;
        const show = e > 0.5 ? next : s;
        if (show !== stage) onStage?.((stage = show));
        const wide = w > h;
        gl.viewport(0, 0, w, h);
        gl.clearColor(0.045, 0.043, 0.055, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.useProgram(pr.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[s]);
        attr(0, 3, 24, 0);
        attr(1, 3, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[next]);
        attr(2, 3, 24, 0);
        attr(3, 3, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, rnd);
        attr(4, 4, 16, 0);
        const noise = [1, 0, 0, 0.05];
        gl.uniform1f(pr.u("T"), t);
        gl.uniform1f(pr.u("E"), e);
        gl.uniform1f(pr.u("na"), noise[s]);
        gl.uniform1f(pr.u("nb"), noise[next]);
        gl.uniform1f(pr.u("S"), wide ? 1.02 : 0.5);
        gl.uniform1f(pr.u("A"), active);
        gl.uniform2f(pr.u("V"), w, h);
        gl.uniform2f(pr.u("M"), mx * 2 - 1, my * 2 - 1);
        gl.uniform2f(pr.u("Off"), wide ? 0.42 : 0, wide ? 0.2 : 0.34);
        gl.drawArrays(gl.POINTS, 0, n);
      },
    };
  });
