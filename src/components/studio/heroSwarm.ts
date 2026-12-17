import { program, QUAD, run } from "../../lib/gl";

// The hero sequence. It opens at night with raw data bursting outwards, which
// settles into a table, then a model, then a decision tree. When the decision
// lands, a wave of light spreads from it and leaves the site's paper behind.
// Later loops stay on paper, with the particles drawn in the site's ink colours.

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 a; layout(location=1) in vec3 ca; layout(location=2) in vec3 b; layout(location=3) in vec3 cb; layout(location=4) in vec4 r;
uniform float T,E,na,nb,S,A,Bm,An; uniform int Em; uniform vec2 V,M,Off; uniform vec3 W; out vec4 c;
const vec3 night[5]=vec3[5](vec3(.95,.91,.84),vec3(.98,.74,.24),vec3(1.,.34,.13),vec3(.34,.55,.95),vec3(.48,.74,.50));
const vec3 ink[5]=vec3[5](vec3(.07,.07,.066),vec3(.86,.58,.07),vec3(.84,.30,.14),vec3(.12,.20,.33),vec3(.32,.50,.35));
vec3 flow(vec3 p,float t){ return vec3(sin(p.y*1.7+t)+cos(p.z*1.3-t*.7),sin(p.z*1.9+t*.8)+cos(p.x*1.5+t*.6),sin(p.x*1.6-t*.9)+cos(p.y*1.4+t)); }
vec3 pal(bool paper, vec3 k){ int i=int(k.x+.5); vec3 x=paper?ink[i]:night[i]; vec3 g=paper?ink[1]:night[1]; return mix(x,g,k.z); }
void main(){
  bool ember=gl_VertexID<Em;
  float e=clamp(E*1.7-r.x*.7,0.,1.); e=e*e*(3.-2.*e); float mid=sin(e*3.14159);
  float n=mix(na,nb,e); vec3 p=mix(a,b,e);
  float bang=1.-exp(-Bm*(2.2+r.x*2.6));
  if(ember){ p=a; p.y=mod(a.y+T*(.10+.16*r.z)+3.,6.)-3.; p+=flow(p*.7+r.yzw,T*.35)*.22; }
  else {
    p+=flow(p*1.1+r.yzw*.6,T*.5)*(n*.16+mid*.42)+flow(p*3.+r.wyz,T)*(n*.04+.004);
    float an=An+mid*.5, cs=cos(an), sn=sin(an); p.xz=mat2(cs,-sn,sn,cs)*p.xz;
    p.yz=mat2(.971,.238,-.238,.971)*p.yz;
  }
  p*=bang*(1.+.35*exp(-Bm*1.5)*sin(Bm*3.2));
  float z=max(5.2-p.z,.35); vec2 asp=vec2(V.y/V.x,1.);
  vec2 q=p.xy*S/z*2.3+(ember?Off*bang*.0+Off*(1.-bang):Off);
  vec2 d=q-M/asp; float l=length(d); q+=d/max(l,.02)*.17*A*exp(-l*l*26.);
  // The wave of light shoves everything it passes.
  vec2 wc=(W.xy*2.-V)/V.y, wd=q-wc; float wl=length(wd), wr=W.z*2./V.y;
  float hit=exp(-(wl-wr)*(wl-wr)*22.)*step(.001,W.z)*step(W.z,length(V)*1.3);
  q+=wd/max(wl,.02)*.16*hit;
  vec2 f=q*asp; gl_Position=vec4(f,0.,1.);
  bool paper=wl<wr;
  float px=V.y/900., blur=abs(z-5.)*.34;
  float size=(ember?2.2+r.w*5.:1.9+r.w*2.2)*px*(4.6/z)*(S*.55+.5)*(1.+blur*blur*.6);
  gl_PointSize=clamp(size,1.,46.*px);
  vec3 k=e<.5?ca:cb; vec3 col=mix(pal(paper,ca),pal(paper,cb),e);
  float lum=mix(ca.y,cb.y,e);
  float al=(.6+.8*r.z)*smoothstep(8.8,3.6,z)/(1.+blur*blur*1.6);
  if(ember) al*=.55+.45*sin(T*1.7+r.x*40.);
  // Quieter behind the headline, so the words always win.
  float clearOf=V.x>V.y?max(smoothstep(-.05,.35,f.x),smoothstep(-.30,.08,f.y)):smoothstep(-.34,-.02,f.y);
  al*=mix(.16,1.,clearOf);
  if(paper){ al=clamp(al*(.34+lum*.75),0.,.92); c=vec4(col*al,al); }
  else { c=vec4(col*lum*al*(1.+mid*.6+hit*2.5+2.*exp(-Bm*2.)),0.); }
}`;
const FS = `#version 300 es
precision highp float; in vec4 c; out vec4 o;
void main(){ o=c*smoothstep(.5,.16,length(gl_PointCoord-.5)); }`;

const BG = `#version 300 es
precision highp float; uniform vec2 V,Off; uniform vec3 W; uniform float T,Bm; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fb(vec2 p){ return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17; }
void main(){
  vec2 p=gl_FragCoord.xy, q=(p*2.-V)/V.y; float u=V.y/900.;
  vec2 k=q-Off; float l=length(k*vec2(.8,1.));
  float neb=W.z>length(V)*1.3?0.:fb(q*1.3+vec2(T*.025,-T*.018)+fb(q*2.+T*.02));
  vec3 nt=vec3(.050,.047,.052);
  // Once the light has passed there is no night left to work out.
  if(W.z<length(V)*1.3){
  nt+=vec3(.13,.17,.30)*smoothstep(.42,.85,neb)*smoothstep(2.1,.1,l)*.75;
  nt+=vec3(.42,.14,.045)*smoothstep(.45,.9,fb(q*1.6-T*.03+5.))*smoothstep(1.5,.0,l)*.6;
  float ring=abs(l-Bm*1.5); nt+=vec3(1.,.50,.20)*exp(-ring*ring*90.)*exp(-Bm*1.9)*.9;
  nt+=vec3(1.,.72,.42)*exp(-l*(3.+Bm*9.))*exp(-Bm*3.2)*2.2;
  }
  vec3 pp=vec3(.9216,.9020,.8667);
  pp=mix(pp,vec3(.985,.955,.90),smoothstep(1.25,.1,l)*.55*smoothstep(-1.,-.45,q.y));
  float d=1e5; if(W.z>0.) d=length(p-W.xy)-W.z+(W.z>length(V)*1.3?0.:(fb(q*3.+T*.4)-.5)*46.*u);
  vec3 c=nt;
  if(W.z>0.){
    c+=vec3(1.,.30,.07)*exp(-max(d,0.)/(95.*u))*1.0+vec3(1.,.62,.22)*exp(-max(d,0.)/(24.*u))*.9;
    vec3 inner=pp+vec3(.10,.03,-.22)*exp(min(d,0.)/(70.*u));
    c=mix(inner,c,smoothstep(-1.5*u,1.5*u,d));
  }
  c+=(h(p+fract(T)*37.)-.5)*.012;
  o=vec4(c,1.);
}`;

const R = Math.random;
type V3 = [number, number, number];
// Colour is stored as [palette index, brightness, blend towards gold].
const CREAM = 0, GOLD = 1, CORAL = 2, BLUE = 3, SAGE = 4;

// Decision tree: five splits, one route taken.
const route = [0, 1, 2, 5, 11, 22];
const node = (l: number, k: number): V3 => {
  const m = 2 ** l, u = m === 1 ? 0 : (k + 0.5) / m - 0.5;
  return [l * 0.72 - 1.8, u * 3.1 * Math.min(1, 0.35 + l * 0.15), Math.sin(k * 2.4 + l) * 0.42 * Math.min(1, l / 2)];
};

function shapes(n: number, embers: number) {
  const make = (f: () => [number, number, number, V3]) => {
    const d = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const [x, y, z, c] = i < embers ? ([R() * 9 - 4.5, R() * 6 - 3, R() * 5.4 - 1.6, [R() < 0.55 ? CORAL : GOLD, 0.9, 0]] as [number, number, number, V3]) : f();
      d.set([x, y, z, ...c], i * 6);
    }
    return d;
  };
  const raw = make(() => {
    const u = R() * 2 - 1, a = R() * 6.283, s = Math.sqrt(1 - u * u);
    // A dense core with long arms thrown outwards.
    const arm = R() < 0.4, r = arm ? 0.6 + 2.6 * R() ** 1.4 : 1.75 * Math.cbrt(R());
    const tw = arm ? Math.floor(R() * 5) * 1.2566 + r * 1.15 + (R() - 0.5) * 0.42 : a;
    return arm
      ? [r * Math.cos(tw) * 1.3, r * Math.sin(tw) * 0.75 + (R() - 0.5) * 0.3, (R() - 0.5) * 1.5, [[CORAL, GOLD, BLUE, CREAM, SAGE][(R() * 5) | 0], 0.95, 0]]
      : [r * s * Math.cos(a) * 1.35, r * u, r * s * Math.sin(a), [(R() * 5) | 0, 0.8, 0]];
  });
  const table = make(() => {
    const sheet = (R() * 3) | 0, col = (R() * 7) | 0, row = (R() * 11) | 0, edge = R() < 0.42;
    let x = R(), y = R();
    if (edge) {
      if (R() < 0.5) x = Math.round(x);
      else y = Math.round(y);
    }
    const id = row === 0 ? GOLD : [CREAM, BLUE, CREAM, SAGE, CREAM, CORAL, CREAM][col];
    return [(col + 0.07 + x * 0.86) * 0.46 - 1.61, 1.35 - (row + 0.1 + y * 0.8) * 0.245, (sheet - 1) * 0.85, [id, (row === 0 ? 1 : edge ? 0.9 : 0.5) * (0.56 + sheet * 0.22), 0]];
  });
  const model = make(() => {
    const i = (R() * 9) | 0, j = (R() * 6) | 0;
    const h = 0.18 + 2.1 * Math.exp(-((i - 6.2) ** 2) / 9 - (j - 2.4) ** 2 / 5) + 0.064 * ((i * 7 + j * 3) % 5);
    const f = R();
    let x = R(), z = R(), y = R();
    if (f < 0.3) y = 1;
    else if (f < 0.65) x = Math.round(x);
    else z = Math.round(z);
    const top = Math.min(1, h / 2.2);
    return [(i + x * 0.74) * 0.4 - 1.75, y * h - 1.1, (j + z * 0.74) * 0.42 - 1.2, [top > 0.72 ? CORAL : BLUE, 0.28 + 0.45 * y, top > 0.72 ? 0.25 : top * 0.9]];
  });
  const tree = make(() => {
    const hot = R() < 0.46, l = 1 + ((R() * 5) | 0), k = hot ? route[l] : (R() * 2 ** l) | 0;
    const A = node(l - 1, k >> 1), B = node(l, k), ball = R() < 0.3, last = hot && l === 5 && ball;
    const t = ball ? 1 : R(), s = t * t * (3 - 2 * t);
    const g = (ball ? (last ? 0.3 : hot ? 0.09 : 0.05) : hot ? 0.024 : 0.009) * Math.cbrt(R());
    const a = R() * 6.283, u = R() * 2 - 1, q = Math.sqrt(1 - u * u);
    return [A[0] + (B[0] - A[0]) * t + g * q * Math.cos(a), A[1] + (B[1] - A[1]) * s + g * u, A[2] + (B[2] - A[2]) * s + g * q * Math.sin(a), hot ? [last ? GOLD : CORAL, last ? 0.9 : 0.36, 0] : [CREAM, 0.22, 0]];
  });
  return [raw, table, model, tree];
}

// [hold, move] for each stage: brisk the first time, calmer afterwards.
const FIRST = [[2, 1.5], [1.4, 1.5], [1.6, 1.7], [5.5, 2.4]];
const LOOP = [[2.2, 2], [3, 2], [3.4, 2.1], [6.5, 2.4]];
const total = (x: number[][]) => x.reduce((s, [h, m]) => s + h + m, 0);
const DAWN = FIRST.slice(0, 3).reduce((s, [h, m]) => s + h + m, 0) - 0.15;
const DAWN_TIME = 2.1;

function moment(t: number) {
  const first = t < total(FIRST);
  const plan = first ? FIRST : LOOP;
  let x = first ? t : (t - total(FIRST)) % total(LOOP);
  for (let s = 0; s < 4; s++) {
    const [hold, move] = plan[s];
    if (x < hold + move) return { s, next: (s + 1) % 4, e: Math.max(0, (x - hold) / move) };
    x -= hold + move;
  }
  return { s: 3, next: 0, e: 0 };
}

export type Wave = { x: number; y: number; r: number; done: boolean };

export const heroSwarm = (canvas: HTMLCanvasElement, onStage: (n: number) => void, onWave: (w: Wave) => void) =>
  run(canvas, 2, (gl) => {
    const small = innerWidth < 800;
    const n = small ? 38000 : 105000, embers = small ? 260 : 700;
    const bg = program(gl, QUAD, BG);
    const pr = program(gl, VS, FS);
    const blank = gl.createVertexArray();
    const vao = gl.createVertexArray();
    const buffers = shapes(n, embers).map((d) => {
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
    const goal = node(5, route[5]);
    let stage = -1;
    let origin: [number, number] | null = null;
    let finished = false;

    return {
      frame({ w, h, t, mx, my, active }) {
        const { s, next, e } = moment(t);
        const show = e > 0.5 ? next : s;
        if (show !== stage) onStage((stage = show));
        const wide = w > h;
        const S = wide ? 1.04 : 0.52, off = wide ? [0.5, 0.14] : [0, 0.36];
        const angle = Math.sin(t * 0.16) * 0.42 + 0.35;

        // The wave starts where the decision is on screen at that moment.
        let r = 0;
        if (t > DAWN) {
          if (!origin) {
            const [x, y, z] = goal;
            const X = Math.cos(angle) * x + Math.sin(angle) * z, Z = -Math.sin(angle) * x + Math.cos(angle) * z;
            const Y = 0.971 * y - 0.238 * Z, Q = 0.238 * y + 0.971 * Z;
            const k = (S / (5.2 - Q)) * 2.3;
            origin = [(X * k + off[0]) * (h / w), Y * k + off[1]];
          }
          const u = Math.min(1, (t - DAWN) / DAWN_TIME);
          r = u >= 1 ? Math.hypot(w, h) * 2 : Math.hypot(w, h) * 1.12 * u * u * (1.6 - 0.6 * u) + 1;
          if (!finished) {
            finished = u >= 1;
            onWave({ x: origin[0] * 0.5 + 0.5, y: 0.5 - origin[1] * 0.5, r: r / h + 0.05, done: finished });
          }
        }
        const ox = origin ? (origin[0] * 0.5 + 0.5) * w : 0, oy = origin ? (origin[1] * 0.5 + 0.5) * h : 0;
        const bang = Math.max(0, t - 0.25);

        gl.viewport(0, 0, w, h);
        gl.disable(gl.BLEND);
        gl.useProgram(bg.p);
        gl.bindVertexArray(blank);
        gl.uniform2f(bg.u("V"), w, h);
        gl.uniform2f(bg.u("Off"), off[0], off[1]);
        gl.uniform3f(bg.u("W"), ox, oy, r);
        gl.uniform1f(bg.u("T"), t);
        gl.uniform1f(bg.u("Bm"), bang);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        // Alpha 0 adds light (night); alpha above 0 lays down ink (paper).
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(pr.p);
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[s]);
        attr(0, 3, 24, 0);
        attr(1, 3, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[next]);
        attr(2, 3, 24, 0);
        attr(3, 3, 24, 12);
        gl.bindBuffer(gl.ARRAY_BUFFER, rnd);
        attr(4, 4, 16, 0);
        const noise = [1, 0, 0, 0.05];
        const set: Record<string, number> = { T: t, E: e, na: noise[s], nb: noise[next], S, A: active, Bm: bang, An: angle };
        for (const k in set) gl.uniform1f(pr.u(k), set[k]);
        gl.uniform1i(pr.u("Em"), embers);
        gl.uniform2f(pr.u("V"), w, h);
        gl.uniform2f(pr.u("M"), mx * 2 - 1, my * 2 - 1);
        gl.uniform2f(pr.u("Off"), off[0], off[1]);
        gl.uniform3f(pr.u("W"), ox, oy, r);
        gl.drawArrays(gl.POINTS, 0, n);
      },
    };
  });
