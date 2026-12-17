import { canvas2d, FONT, headline, program, QUAD, run, texture, upload } from "./gl";

// A wall of live numbers, and a drop of glass that shows what they mean.
const FS = `#version 300 es
precision highp float;
uniform sampler2D A,W,K; uniform vec2 R,Cs; uniform float T; uniform vec3 B[4]; out vec4 o;
float hs(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float sd(vec2 p){ float k=R.y*.11, d=length(p-B[0].xy)-B[0].z;
  for(int i=1;i<4;i++){ float e=length(p-B[i].xy)-B[i].z; float h=clamp(.5+.5*(e-d)/k,0.,1.); d=mix(e,d,h)-k*h*(1.-h); } return d; }
vec3 wall(vec2 p){
  vec2 c=floor(p/Cs), f=fract(p/Cs); float m=texture(W,(c+.5)*Cs/R).a;
  float h=hs(c+1.7); float tick=floor(T*(h<.16?6.:.35)+h*30.);
  float g=floor(hs(c+tick*.137)*15.99);
  if(hs(vec2(floor(c.x/7.),c.y))<.14&&m<.5) g=16.;
  float a=texture(A,vec2((g+f.x)/17.,f.y)).a;
  float warm=step(.985,hs(c*1.31+tick*.011));
  vec3 paper=vec3(.922,.902,.867);
  vec3 ink=m>.5?vec3(.05,.05,.048):mix(vec3(.60,.58,.54),vec3(.84,.33,.17),warm);
  return mix(m>.5?paper*.965:paper,ink,a*(m>.5?1.:.8));
}
void main(){
  vec2 p=gl_FragCoord.xy; float d=sd(p);
  vec2 e=vec2(1.5,0.); vec2 n=normalize(vec2(sd(p+e)-sd(p-e),sd(p+e.yx)-sd(p-e.yx))+1e-5);
  float rad=B[0].z;
  vec3 c=wall(p);
  float sh=sd(p+vec2(-.06,.12)*rad); c*=1.-.40*smoothstep(rad*.34,-rad*.2,sh);
  if(d<1.5){
    float x=clamp(1.+d/(rad*.62),0.,1.);
    float bend=x*x*x*x;
    vec2 off=-n*bend*rad*.72;
    vec2 u=p+off;
    vec3 g=vec3(texture(K,(u-n*bend*5.*R.y/900.)/R).r,texture(K,u/R).g,texture(K,(u+n*bend*9.*R.y/900.)/R).b);
    vec2 li=normalize(vec2(-.6,.8));
    float rim=pow(x,9.);
    g+=rim*max(dot(n,li),0.)*1.1*vec3(1.,.97,.9);
    g+=rim*max(dot(n,-li),0.)*.55*vec3(1.,.72,.45);
    g+=.10*smoothstep(.75,.15,length((p-B[0].xy)/rad-vec2(-.34,.46))*1.6);
    float spot=length(((p-B[0].xy)/rad-vec2(-.46,.60))*vec2(1.,1.7)); g+=.75*smoothstep(.16,.02,spot);
    g*=1.-.22*smoothstep(.97,1.,x);
    c=mix(g,c,smoothstep(-1.,1.5,d));
  }
  o=vec4(c,1.);
}`;

function answer(w: number, h: number, top: number) {
  const { c, x } = canvas2d(w, h);
  x.fillStyle = "#1b2f50";
  x.fillRect(0, 0, w, h);
  const u = Math.min(w, h * 1.6) / 1440;
  x.strokeStyle = "rgba(241,233,216,.10)";
  x.lineWidth = u * 1.5;
  for (let y = h * 0.06; y < h; y += 58 * u) {
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(w, y);
    x.stroke();
  }
  // Bars are the real 2018 quarterly forecast from the MAD Ltd case.
  const q = [40.4, 47.4, 35.7, 73.3];
  q.forEach((v, i) => {
    const bw = w * 0.16, bh = (v / 73.3) * h * 0.8;
    x.fillStyle = i === 3 ? "#d6532b" : "#31507d";
    x.fillRect(w * 0.08 + i * w * 0.225, h * 0.985 - bh, bw, bh);
  });
  const H = headline(x, w, h, top, "#fff6ea");
  x.font = `700 ${Math.max(11, 19 * u)}px "Space Mono", monospace`;
  x.fillStyle = "#efc650";
  const facts = w > h
    ? [["FORECAST ERROR", "24.8% → 7.9%", 0.52, H.y - H.size * 0.42], ["UPTAKE MODELLED", "62.5% → 75%", 0.76, H.y - H.size * 0.42], ["CHECKS RUN", "340", 0.07, H.base + H.size * 0.3], ["WEIGHT SETS TESTED", "20,000", 0.3, H.base + H.size * 0.3]] as const
    : [["FORECAST ERROR", "24.8% → 7.9%", 0.07, H.base + 60 * u * 4], ["CHECKS RUN", "340", 0.6, H.base + 60 * u * 4]] as const;
  facts.forEach(([k, v, fx, y]) => {
    x.font = `700 ${Math.max(11, 17 * u)}px "Space Mono", monospace`;
    x.fillStyle = "#efc650";
    x.fillText(k, w * fx, y);
    x.font = `800 ${Math.max(18, 40 * u)}px ${FONT}`;
    x.fillStyle = "#fff6ea";
    x.fillText(v, w * fx, y + Math.max(20, 42 * u));
  });
  return c;
}

export const lens = (canvas: HTMLCanvasElement) =>
  run(canvas, 2, (gl) => {
    const pr = program(gl, QUAD, FS);
    const A = texture(gl), W = texture(gl), K = texture(gl);
    let cw = 10, ch = 18;
    const blobs = Array.from({ length: 4 }, () => ({ x: 0, y: 0 }));
    let started = false;
    return {
      resize(w, h) {
        const css = canvas.getBoundingClientRect().width || w;
        const k = w / css;
        cw = (css < 800 ? 5.4 : 9) * k;
        ch = (css < 800 ? 9 : 14.5) * k;
        const gw = Math.round(cw * 2), gh = Math.round(ch * 2);
        const a = canvas2d(gw * 17, gh);
        a.x.font = `700 ${gh * 0.86}px "Space Mono", monospace`;
        a.x.textAlign = "center";
        a.x.textBaseline = "middle";
        [..."0123456789.,%£-?"].forEach((s, i) => a.x.fillText(s, (i + 0.5) * gw, gh * 0.53));
        upload(gl, A, a.c);
        const top = w > h ? 0.2 : 0.27;
        const m = canvas2d(w, h);
        headline(m.x, w, h, top, "#000");
        upload(gl, W, m.c);
        upload(gl, K, answer(w, h, top));
        started = false;
      },
      frame({ w, h, t, dt, mx, my, active }) {
        const r = Math.min(w * 0.23, h * 0.255);
        const ix = w * (0.5 + 0.34 * Math.sin(t * 0.42 - 0.9)), iy = h * (0.61 + 0.09 * Math.sin(t * 0.67));
        const gx = ix + (mx * w - ix) * active, gy = iy + (my * h - iy) * active;
        blobs.forEach((b, i) => {
          const a = t * (0.5 + i * 0.13) + i * 2.1, orbit = i ? r * (0.78 + 0.2 * Math.sin(t * 0.6 + i)) : 0;
          const tx = gx + Math.cos(a) * orbit, ty = gy + Math.sin(a) * orbit;
          const k = started ? 1 - Math.exp(-dt * (i ? 5.5 - i * 1.3 : 12)) : 1;
          b.x += (tx - b.x) * k;
          b.y += (ty - b.y) * k;
        });
        started = true;
        gl.viewport(0, 0, w, h);
        gl.useProgram(pr.p);
        [A, W, K].forEach((tex, i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.uniform1i(pr.u("AWK"[i]), i);
        });
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform2f(pr.u("R"), w, h);
        gl.uniform2f(pr.u("Cs"), cw, ch);
        gl.uniform1f(pr.u("T"), t);
        gl.uniform3fv(pr.u("B"), blobs.flatMap((b, i) => [b.x, b.y, r * [1, 0.42, 0.3, 0.2][i]]));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  });
