import { canvas2d, FONT, program, QUAD, run, texture } from "./gl";

// Thousands of paper blocks. DATA never sits still: its blocks keep jumping to
// new heights in mixed colours. DECISIONS is level and one colour.
const FS = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D H; uniform vec2 R; uniform vec2 G; uniform vec3 O; uniform float F; out vec4 o;
const float HM=13.; const vec3 L=normalize(vec3(-.58,.62,.34));
vec2 at(ivec2 c){ if(c.x<0||c.y<0||c.x>=int(G.x)||c.y>=int(G.y)) return vec2(.5,0.); return texelFetch(H,c,0).rg; }
bool march(vec3 ro, vec3 rd, int n, out float t, out vec3 nor, out ivec2 cell){
  vec2 p=ro.xz; ivec2 c=ivec2(floor(p)); vec2 iv=1./rd.xz; ivec2 st=ivec2(sign(rd.xz));
  vec2 side=(vec2(c)+step(0.,rd.xz)-p)*iv, del=abs(iv); vec3 inv=1./rd;
  for(int i=0;i<n;i++){
    float h=at(c).x;
    float g=h>1.9?.05:.022; vec3 a=(vec3(float(c.x)+g,-1.,float(c.y)+g)-ro)*inv, b=(vec3(float(c.x)+1.-g,h,float(c.y)+1.-g)-ro)*inv;
    vec3 lo=min(a,b), hi=max(a,b);
    float t0=max(max(lo.x,lo.y),lo.z), t1=min(min(hi.x,hi.y),hi.z);
    if(t1>max(t0,0.)&&t0>0.){ t=t0; cell=c; nor=-sign(rd)*step(lo.yzx,lo.xyz)*step(lo.zxy,lo.xyz); return true; }
    float tn=min(side.x,side.y); if(ro.y+rd.y*tn<-.4||ro.y+rd.y*tn>HM) return false;
    if(side.x<side.y){ side.x+=del.x; c.x+=st.x; } else { side.y+=del.y; c.y+=st.y; }
  }
  return false;
}
vec3 tint(float id){
  if(id<.5) return vec3(.935,.90,.855);
  if(id<1.5) return vec3(.90,.31,.13);
  if(id<2.5) return vec3(.10,.19,.35);
  if(id<3.5) return vec3(.95,.74,.24);
  if(id<4.5) return vec3(.56,.69,.54);
  return vec3(.98,.965,.93);
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-R)/R.y;
  vec3 fw=normalize(vec3(G.x*.5,0.,G.y*.5)-O), rt=normalize(cross(vec3(0,1,0),fw)), up=cross(fw,rt);
  vec3 rd=normalize(uv.x*rt+uv.y*up+F*fw);
  vec3 ro=O+rd*((HM-O.y)/rd.y);
  float t; vec3 n; ivec2 c; vec3 col=vec3(.66,.63,.62);
  if(march(ro,rd,64,t,n,c)){
    vec3 p=ro+rd*t; vec2 d=at(c); vec3 base=tint(d.y);
    float dif=max(dot(n,L),0.); float ts; vec3 ns; ivec2 cs;
    if(dif>0.&&march(p+n*.012,L,26,ts,ns,cs)) dif=0.;
    vec2 f=p.xz-vec2(c); float ao=1.;
    if(n.y>.5){
      ao-=.42*clamp((at(c+ivec2(1,0)).x-d.x)*.4,0.,1.)*smoothstep(.2,1.,f.x);
      ao-=.42*clamp((at(c-ivec2(1,0)).x-d.x)*.4,0.,1.)*smoothstep(.8,0.,f.x);
      ao-=.42*clamp((at(c+ivec2(0,1)).x-d.x)*.4,0.,1.)*smoothstep(.2,1.,f.y);
      ao-=.42*clamp((at(c-ivec2(0,1)).x-d.x)*.4,0.,1.)*smoothstep(.8,0.,f.y);
    } else ao=d.x<1.9?.96:mix(.42,1.,smoothstep(-.3,d.x,p.y));
    vec3 amb=mix(vec3(.50,.50,.64),vec3(.72,.76,.86),n.y*.5+.5);
    col=base*(amb*ao*.74+vec3(1.10,.98,.86)*dif*.50);
    if(n.y<.5) col+=base*smoothstep(.16,0.,d.x-p.y)*.16;
  }
  col=pow(clamp(col,0.,1.),vec3(.96));
  o=vec4(col,1.);
}`;

export const city = (canvas: HTMLCanvasElement) =>
  run(canvas, 2, (gl) => {
    const pr = program(gl, QUAD, FS);
    const tex = texture(gl, gl.NEAREST);
    let cols = 0, rows = 0;
    let h = new Float32Array(), v = new Float32Array(), goal = new Float32Array(), kind = new Uint8Array(), buf = new Float32Array();
    let asp = 1;
    const pitch = 1.02;
    const dist = 170;
    return {
      resize(w, hh) {
        const a = w / hh;
        asp = a;
        const nc = a > 1 ? 136 : 112;
        const nr = Math.ceil(nc / a / Math.sin(pitch)) + 46;
        if (nc === cols && nr === rows) return;
        cols = nc;
        rows = nr;
        const n = cols * rows;
        h = new Float32Array(n).map(() => Math.random() * 9);
        v = new Float32Array(n);
        goal = new Float32Array(n);
        kind = new Uint8Array(n);
        buf = new Float32Array(n * 2);
        const stamp = (text: string, dy: number, id: number) => {
          const { c, x } = canvas2d(cols, rows);
          x.font = `900 20px ${FONT}`;
          const em = (cols * (a > 1 ? 0.8 : 0.9) * 20) / x.measureText("DECISIONS").width;
          x.font = `900 ${em}px ${FONT}`;
          const left = (cols - x.measureText("DECISIONS").width) / 2;
          x.translate(0, rows / 2);
          x.scale(1, 1.16);
          x.fillText(text, left, em * dy);
          const d = x.getImageData(0, 0, c.width, c.height).data;
          for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if (d[(r * cols + k) * 4 + 3] > 118) kind[(rows - 1 - r) * cols + k] = id;
        };
        stamp("DATA", -0.42, 2);
        stamp("DECISIONS", 0.5, 1);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, cols, rows, 0, gl.RG, gl.FLOAT, null);
      },
      frame({ w, h: hh, t, dt, mx, my, active }) {
        const F = (asp * dist) / (cols * 0.5 - 1);
        const cy = Math.sin(pitch), cz = Math.cos(pitch);
        // Where the pointer touches the field.
        const ux = (mx * 2 - 1) * asp, uy = my * 2 - 1;
        const ry = uy * cz - F * cy, rz = uy * cy + F * cz;
        const k = (dist * cy - 3) / -ry;
        const px = cols / 2 + ux * k, pz = rows / 2 - dist * cz + rz * k;
        const sub = Math.min(dt, 0.034) * 60;
        for (let r = 0, i = 0; r < rows; r++) for (let c = 0; c < cols; c++, i++) {
          const id = kind[i];
          const settled = t > 0.5 + (c / cols) * 1.5 + ((i * 7919) % 97) / 260;
          if (!settled) {
            if (Math.random() < 0.05) goal[i] = Math.random() * 9;
          } else if (id === 2) {
            if (goal[i] < 3 || Math.random() < 0.016 * sub) goal[i] = 3.2 + Math.random() * 3.8;
          } else if (id === 1) goal[i] = 5.4;
          else goal[i] = 0.6 + 0.5 * Math.sin(c * 0.11 + t * 0.5) * Math.cos(r * 0.13 - t * 0.36) * Math.min(1, Math.min(c, cols - c, r, rows - r) / 12);
          const dx = c - px, dz = r - pz, d2 = dx * dx + dz * dz;
          const bump = active * (d2 < 420 ? 3.2 * Math.exp(-d2 / 46) * (id === 1 ? 0.5 : 1) + 0.9 * Math.sin(Math.sqrt(d2) * 0.9 - t * 7) * Math.exp(-d2 / 120) : 0);
          v[i] += (goal[i] + bump - h[i]) * 0.055 * sub;
          v[i] *= Math.pow(0.8, sub);
          h[i] = Math.max(0.1, h[i] + v[i] * sub);
          buf[i * 2] = h[i];
          buf[i * 2 + 1] = id === 2 ? [2, 2, 3, 2, 2, 4, 2, 2, 5][(i * 7919) % 9] : id === 1 ? 1 : 0;
        }
        gl.viewport(0, 0, w, hh);
        gl.useProgram(pr.p);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, rows, gl.RG, gl.FLOAT, buf);
        gl.uniform2f(pr.u("R"), w, hh);
        gl.uniform2f(pr.u("G"), cols, rows);
        gl.uniform3f(pr.u("O"), cols / 2, dist * cy, rows / 2 - dist * cz);
        gl.uniform1f(pr.u("F"), F);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  });
