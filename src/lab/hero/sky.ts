import { canvas2d, headline, program, QUAD, run, texture, upload } from "./gl";

// Real volumetric clouds. The headline stands inside them, so some drift in
// front and some behind. The fog clears on load, and parts around the pointer.
const CLOUDS = `#version 300 es
precision highp float; precision highp sampler3D;
uniform sampler3D N; uniform vec2 R; uniform float T, C, A; uniform vec2 M;
layout(location=0) out vec4 back; layout(location=1) out vec4 front;
const vec3 L=normalize(vec3(.60,.40,.69));
const vec3 K=normalize(vec3(.42,.80,-.22));
const float Z=5.;
float den(vec3 p, bool fine){
  vec3 q=p; q.x+=T*.09; q.z+=T*.16;
  float b=texture(N,q*vec3(.105,.12,.105)).r;
  float sea=smoothstep(.35,-2.15,p.y-.62*exp(-(p.z-3.7)*(p.z-3.7)*.7));
  float side=smoothstep(2.6,7.5,abs(p.x-.6))*smoothstep(3.6,.4,abs(p.y-1.5))*smoothstep(5.6,8.,p.z);
  float cov=max(sea*1.02, side*.72);
  cov=max(cov,(1.-C)*1.05);
  float v=b-(1.-cov);
  if(v<-.02) return 0.;
  if(fine) v-=(1.-texture(N,q*.37+.31).r)*.30;
  vec2 m=M*p.z;
  float hole=exp(-dot(p.xy-m,p.xy-m)/(.11*p.z*p.z))*A*smoothstep(7.5,5.,p.z);
  v-=hole*.9;
  return clamp(v*6.5,0.,1.);
}
vec3 sky(vec3 rd){
  float h=rd.y;
  vec3 c=mix(vec3(1.,.80,.64),vec3(.72,.82,.92),smoothstep(-.05,.26,h));
  c=mix(c,vec3(.30,.52,.80),smoothstep(.16,.66,h));
  float s=max(dot(rd,L),0.);
  return c+vec3(1.,.62,.34)*(pow(s,14.)*.16+pow(s,260.)*.40)+vec3(1.,.95,.85)*smoothstep(.9990,.9994,s);
}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-R)/R.y;
  vec3 d=vec3(uv*.75+vec2(0.,.03),1.); vec3 rd=normalize(d);
  float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 bg=sky(rd);
  float s=max(dot(rd,L),0.);
  float glow=.35+pow(s,4.)*1.1;
  vec4 f=vec4(0.), b=vec4(0.);
  float z=.9, dz;
  for(int i=0;i<54;i++){
    dz=.11+z*.040; z+=dz;
    if(z>17.) break;
    vec3 p=d*(z-dz*jit);
    float n=den(p,true);
    if(n>.004){
      float sh=0.;
      for(int k=1;k<=3;k++) sh+=den(p+K*(.17*float(k)*float(k)),false);
      float tr=exp(-sh*.80);
      vec3 low=mix(vec3(.47,.46,.70),vec3(.86,.68,.72),smoothstep(-2.6,.4,p.y));
      vec3 c=mix(low,vec3(1.,.945,.885),tr);
      c+=vec3(1.,.55,.30)*tr*glow*.20*(1.-n*.5);
      c=mix(c,bg,smoothstep(7.,17.,z)*.75);
      float a=1.-exp(-n*dz*5.2);
      if(z<Z){ f.rgb+=(1.-f.a)*a*c; f.a+=(1.-f.a)*a; if(f.a>.985) break; }
      else { b.rgb+=(1.-b.a)*a*c; b.a+=(1.-b.a)*a; if(b.a>.985) break; }
    }
  }
  back=vec4(b.rgb+bg*(1.-b.a),1.); front=f;
}`;

const COMP = `#version 300 es
precision highp float;
uniform sampler2D B,F,W; uniform vec2 R,S; uniform float T; out vec4 o;
vec4 soft(sampler2D t, vec2 u){ vec2 e=1./S;
  return texture(t,u)*.28+(texture(t,u+e*vec2(1.2,.4))+texture(t,u+e*vec2(-.4,1.2))+texture(t,u+e*vec2(-1.2,-.4))+texture(t,u+e*vec2(.4,-1.2)))*.18; }
void main(){
  vec2 u=gl_FragCoord.xy/R;
  vec3 c=soft(B,u).rgb; vec4 f=soft(F,u);
  float w=texture(W,u).a;
  float lit=clamp(texture(W,u+vec2(.0018,.0022)).a,0.,1.);
  vec3 ink=mix(vec3(.065,.06,.075),vec3(.93,.55,.34),(1.-lit)*.85);
  c=mix(c,ink,w);
  c=f.rgb+c*(1.-f.a);
  float g=fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453);
  o=vec4(c+(g-.5)*.022,1.);
}`;

function volume(n: number) {
  const out = new Float32Array(n ** 3);
  const cells = (f: number) => {
    const p = new Float32Array(f ** 3 * 3).map(() => Math.random());
    return (x: number, y: number, z: number) => {
      const X = (x / n) * f, Y = (y / n) * f, W = (z / n) * f;
      const ix = Math.floor(X), iy = Math.floor(Y), iz = Math.floor(W);
      let best = 9;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) {
        const cx = ix + a, cy = iy + b, cz = iz + c;
        const i = (((cz + f) % f) * f * f + ((cy + f) % f) * f + ((cx + f) % f)) * 3;
        const dx = cx + p[i] - X, dy = cy + p[i + 1] - Y, dz = cz + p[i + 2] - W;
        best = Math.min(best, dx * dx + dy * dy + dz * dz);
      }
      return 1 - Math.sqrt(best);
    };
  };
  const a = cells(4), b = cells(9), c = cells(18);
  let lo = 9, hi = -9, i = 0;
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const v = a(x, y, z) * 0.62 + b(x, y, z) * 0.26 + c(x, y, z) * 0.12;
    out[i++] = v;
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  return Uint8Array.from(out, (v) => ((v - lo) / (hi - lo)) * 255);
}

export const sky = (canvas: HTMLCanvasElement) =>
  run(canvas, 2, (gl) => {
    const cloud = program(gl, QUAD, CLOUDS);
    const comp = program(gl, QUAD, COMP);
    const vol = gl.createTexture();
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_3D, vol);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, 64, 64, 64, 0, gl.RED, gl.UNSIGNED_BYTE, volume(64));
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR);
    gl.activeTexture(gl.TEXTURE0);
    const B = texture(gl), F = texture(gl), W = texture(gl);
    const fb = gl.createFramebuffer();
    let sw = 2, sh = 2;
    return {
      resize(w, h, quality) {
        const k = Math.min(1, Math.sqrt(330000 / (w * h)) * quality);
        sw = Math.round(w * k);
        sh = Math.round(h * k);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        [B, F].forEach((t, i) => {
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
        });
        gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
        const { c, x } = canvas2d(w, h);
        headline(x, w, h, w > h ? 0.19 : 0.3, "#000");
        upload(gl, W, c);
      },
      frame({ w, h, t, mx, my, active }) {
        // Settles with some cloud left, so there is always something to part.
        const clear = 0.63 * (1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.3) / 3.5)), 3));
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.viewport(0, 0, sw, sh);
        gl.useProgram(cloud.p);
        gl.uniform1i(cloud.u("N"), 3);
        gl.uniform2f(cloud.u("R"), sw, sh);
        gl.uniform1f(cloud.u("T"), t);
        gl.uniform1f(cloud.u("C"), clear);
        gl.uniform1f(cloud.u("A"), active);
        gl.uniform2f(cloud.u("M"), (mx * 2 - 1) * (w / h) * 0.75, (my * 2 - 1) * 0.75 + 0.03);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, w, h);
        gl.useProgram(comp.p);
        [B, F, W].forEach((tex, i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.uniform1i(comp.u("BFW"[i]), i);
        });
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform2f(comp.u("R"), w, h);
        gl.uniform2f(comp.u("S"), sw, sh);
        gl.uniform1f(comp.u("T"), t);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  });
