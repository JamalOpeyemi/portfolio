// The X in real 3D: four metal arms, one point of light in misty air, and the first project's picture waiting behind them.
// Every shape is worked out exactly for each dot on the screen, so there are no 3D files to download and the shadows are always sharp.
// It normally runs in the background (x-worker.ts), so the page itself never waits for it.
export type View = {
  w: number; h: number; // canvas size in real screen dots
  at: [number, number]; f: number; // where the middle of the X sits, and the strength of the lens, in real screen dots
  cam: number; // how far the camera is in front of the middle of the X; below 0 it has passed through
  turn: [number, number]; lamp: [number, number, number];
  light: number; reach: number; edge: number; swell: number; // how the light comes on
  core: number; // how tightly the point of light is drawn in; above 1 while the camera is right next to it, so it never glares
  haze: number; low: [number, number, number]; // mist, and where the bottom of the screen falls into the dark
  board: [number, number, number]; // the picture: half its width, half its height, and how far behind the X it is
  glint: number; // a strip of light that runs along the metal as you move
  spot: number; even: number; there: number; // light falling on the picture, light covering all of it, and how solid it is
};
export type Paint = { show(v: View): void; picture(im: ImageBitmap | HTMLImageElement): void; wait(): void };

const VERTEX = 'IN vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
// Shared by both drawings below
const START = `precision highp float;
uniform vec2 res,at,crop;uniform float f,light,reach,edge,swell,haze,spot,even,there,cam,glint,core;
uniform mat3 turn;uniform vec3 lamp,low,board;uniform sampler2D pic,mist;uniform float fine,small;
const float SL=.6755,CS=.82865;const vec3 BASE=vec3(10.,10.,11.)/255.;
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float sq(float x){return x*x;}
// An arm is a leaning box, and all four are worked out together, one in each slot of a vec4.
// This turns a point (or, with k 0, a direction) into each box's own measurements, where the box runs from -1 to 1 each way.
const vec4 SX=vec4(1.,-1.,1.,-1.),SY=vec4(1.,1.,-1.,-1.);
void inbox(vec3 p,float k,out vec4 a,out vec4 b,out vec4 c){vec4 y=p.y*SY;a=(p.x*SX-SL*y)/4.056;b=(y-28.8*k)/19.2;c=vec4(p.z/4.6);}
`;
// First drawing, at half size: the mist and the shadows in it. Mist is soft, so nobody can tell, and it saves most of the work.
const MIST = START + `vec4 low4,high4;
void cut(vec4 a,vec4 b){vec4 t=-a/(b+1.3e-9),k=step(0.,b)*2e9;low4=max(low4,min(t,k-1e9));high4=min(high4,max(t,k-1e9));}
// The stretch of a line of sight that lies in each arm's shadow. The shadow of a solid box is one unbroken stretch, so this is exact.
// The light only ever moves in the gap between the arms and straight back, so the leaning sides never face it and can be left out.
void shade(vec3 o,vec3 d,vec3 l){
  vec4 lx,ly,lz,ox,oy,oz,dx,dy,dz;inbox(l,1.,lx,ly,lz);inbox(o,1.,ox,oy,oz);inbox(d,0.,dx,dy,dz);
  vec4 gx=step(0.,lx)*2.-1.,gz=step(0.,lz)*2.-1.;
  lx*=gx;ly=-ly;lz*=gz;ox=lx-ox*gx;oy+=ly;oz=lz-oz*gz;dx*=-gx;dz*=-gz;lx=min(lx-1.,-.01);ly-=1.;lz-=1.;
  low4=vec4(0.);high4=vec4(1e5);
  cut(oy-ly,dy);cut((lx+2.)*oy-ly*ox,(lx+2.)*dy-ly*dx);cut(ly*ox-lx*oy,ly*dx-lx*dy);
  cut((lz+2.)*oy-ly*oz,(lz+2.)*dy-ly*dz);cut(ly*oz-min(lz,-.01)*oy,ly*dz-min(lz,-.01)*dy);
  if(lz.x>0.){cut(oz-lz,dz);cut((lx+2.)*oz-lz*ox,(lx+2.)*dz-lz*dx);cut(lz*ox-lx*oz,lz*dx-lx*dz);cut((ly+2.)*oz-lz*oy,(ly+2.)*dz-lz*dy);}
  high4=max(high4,low4);
}
// Two answers for each dot: how much lit mist there is all the way, and how much there is in front of the picture
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),s=(px-at)/f;
  vec3 dw=normalize(vec3(s.x,-s.y,-1.)),o=vec3(0.,0.,cam)*turn,d=dw*turn,l=lamp*turn;
  float b=dot(l-o,d),H=sqrt(dot(o+d*b-l,o+d*b-l)+20.),t0=atan(-b/H),tp=(board.z-cam)/dw.z;
  low4=high4=vec4(1e5);if(cam>-62.)shade(o,d,l);
  vec4 e0=atan((low4-b)/H),e1=atan((high4-b)/H);float all=atan((1e5-b)/H),near=atan((tp-b)/H);
  OUT=vec4(all-t0-.96*dot(max(min(e1,vec4(all))-min(e0,vec4(all)),0.),vec4(1.)),near-t0-.96*dot(max(min(e1,vec4(near))-min(e0,vec4(near)),0.),vec4(1.)),0.,1.);
  if(small>0.)OUT=sqrt(max(OUT,0.)/3.2)+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
}`;
// Second drawing, at full size: the metal, the point of light and the picture
const SCENE = START + `// A dark studio around the X: two tall strip lights and a faint one above
float studio(vec3 r){
  return ss(.80,.97,r.x*.92+r.z*.38)*(.35+.65*ss(-.7,.5,r.y))*1.3+ss(.86,.99,-r.x*.97+r.z*.22)*.8+ss(.55,1.,r.y)*.35+.015
    +1.5*exp(-sq((r.x+r.y*.45-glint)/.085))*ss(.5,.9,r.z);
}
float metal(vec3 p,vec3 d,vec3 l,vec2 s,float on,float R){
  float y=p.y*s.y,x=p.x*s.x,e=x-(6.485+SL*(y-9.6)),da=(abs(e)-4.056)*CS,db=max(9.6-y,y-48.),dz=abs(p.z)-4.6;
  vec3 na=vec3(CS*s.x,-SL*CS*s.y,0.)*sign(e),nb=vec3(0.,y<28.8?-s.y:s.y,0.),nz=vec3(0.,0.,sign(p.z));
  float h=clamp(.5-.5*(db-da)/R,0.,1.),m=db+(da-db)*h+R*h*(1.-h),k=clamp(.5-.5*(dz-m)/R,0.,1.);
  vec3 n=normalize(mix(nz,mix(nb,na,h),k)),v=-d,r=reflect(d,n);
  float nv=clamp(dot(n,v),0.,1.),c=studio(turn*r)*(.19+.81*pow(1.-nv,4.)*ss(0.,.14,nv))*1.25*ss(-.02,.05,nv)*(.35+.65*exp(-length(p)/42.));
  vec3 q=l-p;float dl=length(q);q/=dl;
  float nl=max(dot(n,q),0.),sp=pow(max(dot(n,normalize(q+v)),0.),38.);
  return c*mix(.55,1.,min(on,1.))+on*(ss(0.,.06,nl)*1100./(dl*dl+120.)*(nl*.55+sp*.9)+.16*exp(-dl/20.)*(.4+.6*nv));
}
vec3 tone(float L){
  float m=pow(1.-exp(-max(L-.013,0.)*1.525),.5814);
  vec3 c=mix(BASE,vec3(150.,157.,172.)/255.,pow(clamp(m/.62,0.,1.),1.35));
  return mix(c,vec3(246.,248.,252.)/255.,clamp((m-.62)/.38,0.,1.));
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),s=(px-at)/f;
  vec3 dw=normalize(vec3(s.x,-s.y,-1.)),cw=vec3(0.,0.,cam),o=cw*turn,d=dw*turn,l=lamp*turn;
  float b=dot(l-o,d);vec3 near=o+d*b-l;float h=length(near),H=sqrt(h*h+20.);
  float on=(1.-ss(reach-edge,reach,h/96.))*light*(1.+swell);
  // Where this line of sight meets the first project's picture
  float tp=(board.z-cam)/dw.z;vec2 q=dw.xy*tp,gap=(board.xy-abs(q))*f*-dw.z/max(tp,1.);
  float inside=tp>0.?clamp(gap.x+.5,0.,1.)*clamp(gap.y+.5,0.,1.):0.;
  // The arms, looked at four times per dot so their edges are smooth
  float hits=0.,far=0.,arms=0.,T=1e5;vec3 mid=o-d*dot(o,d);
  if(dot(mid,mid)<3900.&&cam>-62.){
    vec4 ox,oy,oz,ux,uy,uz,best=vec4(1e5);inbox(o,1.,ox,oy,oz);inbox(d,0.,ux,uy,uz);vec3 e=vec3(s.x,-s.y,-1.);
    ux=1./(ux+1.3e-7);uy=1./(uy+1.3e-7);uz=1./(uz+1.3e-7);
    vec4 deep=min(min(-ox*ux+abs(ux),-oy*uy+abs(uy)),-oz*uz+abs(uz))-max(max(-ox*ux-abs(ux),-oy*uy-abs(uy)),-oz*uz-abs(uz));
    if(max(max(deep.x,deep.y),max(deep.z,deep.w))>-11.)for(int i=0;i<4;i++){
      vec4 dx,dy,dz;vec2 j=(i==0?vec2(.125,.375):i==1?vec2(-.375,.125):i==2?vec2(.375,-.125):vec2(-.125,-.375))/f;
      inbox((e+vec3(j,0.))*turn,0.,dx,dy,dz);dx=1./(dx+1.3e-7);dy=1./(dy+1.3e-7);dz=1./(dz+1.3e-7);
      vec4 n=max(max(-ox*dx-abs(dx),-oy*dy-abs(dy)),-oz*dz-abs(dz)),x=min(min(-ox*dx+abs(dx),-oy*dy+abs(dy)),-oz*dz+abs(dz)),k=step(n,x)*step(.5,n);
      best=min(best,max(n,0.)*k+(1.-k)*1e5);n=max(n,0.)*k+(1.-k)*1e5;float c=min(min(n.x,n.y),min(n.z,n.w));if(c<9e4){hits+=.25;far+=c;}
    }
    if(hits>0.){
      T=min(min(best.x,best.y),min(best.z,best.w));far*=.25*length(e)/hits;
      vec4 w=step(best,vec4(T));vec2 W=w.x>.5?vec2(1.,1.):w.y>.5?vec2(-1.,1.):w.z>.5?vec2(1.,-1.):vec2(-1.,-1.);
      arms=min(metal(o+d*far,d,l,W,on,max(.7,3.2*far/f)),3.)*hits*ss(.5,26.,far);
    }
  }
  // Mist lit by the point of light, minus the stretches in shadow
  vec4 m=READ(mist,gl_FragCoord.xy/res,0.);if(small>0.)m*=m*3.2;
  float seen=mix(m.x,m.y,inside*there);if(hits>0.)seen=mix(seen,atan((far-b)/H)-atan(-b/H),hits);
  float L=arms+on*haze*.7*(1.+.02*h)*exp(-h/80.)/H*max(seen,0.);
  // The point of light itself, and the glow it leaves on the four inner ends
  float clear=(1.-hits*(1.-ss(b-16.,b+16.,far)))*ss(2.,14.,b);
  float hc=h*core;L+=on*haze*clear*(3.*exp(-sq(hc/1.3))+.5*exp(-hc/2.1)+.05*exp(-h/14.4)+.3*exp(-hc*hc/9.7));
  vec4 cx=6.485*SX-o.x,cy=9.6*SY-o.y;float cz=-o.z;vec4 t4=cx*d.x+cy*d.y+cz*d.z;
  vec4 glow=max(cy*SY/sqrt(cx*cx+cy*cy+cz*cz),0.)*smoothstep(vec4(4.),vec4(40.),t4);
  cx=max(abs(d.x*t4-cx)-3.2,0.);cy=d.y*t4-cy;vec4 z4=max(abs(d.z*t4-cz)-3.4,0.);
  L+=on*1.1*ss(60.,10.,length(l))*min(1.5,dot(glow*exp(-(cx*cx+cy*cy+z4*z4)/7.),vec4(1.)));
  vec3 c=tone(L);
  c=mix(c,BASE+(c-BASE)*(1.-.9*ss(low.x,low.y,px.y/res.y)),low.z);
  // The picture is lit by the same light: first a pool in the middle, then all of it
  if(there>0.&&inside>0.){
    float up=max(lamp.z-board.z,1.),r=length(q-lamp.xy),E=spot*pow(up*up/(up*up+r*r),1.5)*sq(min(1.,26./up));
    E=mix(E,1.,even);
    vec3 p=READ(pic,.5+vec2(q.x,-q.y)/board.xy*.5*crop,fine).rgb*pow(E,.4545);
    float k=inside*there*(1.-hits);
    c=1.-(1.-max(c-BASE*k,0.))*(1.-p*k);
  }
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*1.6/255.*(1.-even);
  OUT=vec4(c,1.);
}`;

export async function painter(cv: HTMLCanvasElement | OffscreenCanvas): Promise<Paint | null> {
  const how = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' } as const;
  const two = cv.getContext('webgl2', how) as WebGL2RenderingContext | null;
  const g = two ?? (cv.getContext('webgl', how) as WebGLRenderingContext | null);
  if (!g) return null;
  const words = (src: string) => two
    ? '#version 300 es\n' + src.replace('IN ', 'in ').replace('uniform vec2 res', 'out vec4 seen4;uniform vec2 res').replace(/OUT/g, 'seen4').replace(/READ\(/g, 'textureLod(')
    : src.replace('IN ', 'attribute ').replace(/OUT/g, 'gl_FragColor').replace(/READ\(([^;]*?),(fine|0\.)\)/g, 'texture2D($1)');
  const NAMES = ['res', 'at', 'crop', 'f', 'light', 'reach', 'edge', 'swell', 'haze', 'spot', 'even', 'there', 'cam', 'glint', 'core', 'turn', 'lamp', 'low', 'board', 'pic', 'mist', 'fine', 'small'];
  const both = [MIST, SCENE].map((source) => {
    const p = g.createProgram()!;
    for (const [kind, src] of [[g.VERTEX_SHADER, VERTEX], [g.FRAGMENT_SHADER, source]] as const) { const s = g.createShader(kind)!; g.shaderSource(s, words(src)); g.compileShader(s); g.attachShader(p, s); }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); return p;
  });
  // Getting the drawings ready takes a moment the first time. Asking "are you done?" too early would freeze the whole page, so it only peeks.
  const peek = g.getExtension('KHR_parallel_shader_compile');
  if (peek) for (let i = 0; i < 500 && !both.every((p) => g.getProgramParameter(p, peek.COMPLETION_STATUS_KHR)); i++) await new Promise((r) => setTimeout(r, 8));
  for (const p of both) if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.warn(g.getAttachedShaders(p)?.map((s) => g.getShaderInfoLog(s)).join('\n')); return null; }
  const [M, U] = both.map((p) => Object.fromEntries(NAMES.map((n) => [n, g.getUniformLocation(p, n)])));
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  // Where the mist is kept between the two drawings, with fine shades if the device can do it
  const fine = !!two && !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'));
  const mist = g.createTexture(), room = g.createFramebuffer(); let mw = 0, mh = 0, small = fine ? 0 : 1;
  function keep(w: number, h: number) {
    if (w === mw && h === mh) return;
    mw = w; mh = h; g!.activeTexture(g!.TEXTURE1); g!.bindTexture(g!.TEXTURE_2D, mist);
    for (;;) {
      if (small || !two) g!.texImage2D(g!.TEXTURE_2D, 0, g!.RGBA, w, h, 0, g!.RGBA, g!.UNSIGNED_BYTE, null);
      else two.texImage2D(two.TEXTURE_2D, 0, two.RGBA16F, w, h, 0, two.RGBA, two.HALF_FLOAT, null);
      for (const [k, v] of [[g!.TEXTURE_WRAP_S, g!.CLAMP_TO_EDGE], [g!.TEXTURE_WRAP_T, g!.CLAMP_TO_EDGE], [g!.TEXTURE_MIN_FILTER, g!.LINEAR], [g!.TEXTURE_MAG_FILTER, g!.LINEAR]]) g!.texParameteri(g!.TEXTURE_2D, k, v);
      g!.bindFramebuffer(g!.FRAMEBUFFER, room); g!.framebufferTexture2D(g!.FRAMEBUFFER, g!.COLOR_ATTACHMENT0, g!.TEXTURE_2D, mist, 0);
      if (small || g!.checkFramebufferStatus(g!.FRAMEBUFFER) === g!.FRAMEBUFFER_COMPLETE) break;
      small = 1;
    }
    g!.activeTexture(g!.TEXTURE0);
  }
  g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([10, 10, 11, 255]));
  let shape = 1, dots = 1;
  return {
    picture(im) {
      shape = im.width / im.height; dots = im.width;
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      if (two) g.generateMipmap(g.TEXTURE_2D); // keeps it clean while it is small and far away
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, two ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR);
    },
    show(v) {
      if (cv.width !== v.w || cv.height !== v.h) { cv.width = v.w; cv.height = v.h; }
      const [ry, rx] = v.turn, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const turn = [cy, 0, -sy, sy * sx, cx, cy * sx, sy * cx, -sx, cy * cx];
      // The mist, at half size
      const w = Math.ceil(v.w / 2), h = Math.ceil(v.h / 2); keep(w, h);
      // The camera and light are the same for both drawings
      const camera = (u: typeof U, k: number, w: number, h: number) => {
        g.uniformMatrix3fv(u.turn, false, turn); g.uniform2f(u.res, w, h); g.uniform2f(u.at, v.at[0] * k, v.at[1] * k); g.uniform1f(u.f, v.f * k);
        g.uniform1f(u.cam, v.cam); g.uniform3f(u.lamp, ...v.lamp); g.uniform3f(u.board, ...v.board); g.uniform1f(u.small, small);
        g.viewport(0, 0, w, h);
      };
      g.bindFramebuffer(g.FRAMEBUFFER, room); g.useProgram(both[0]); camera(M, w / v.w, w, h); g.drawArrays(g.TRIANGLES, 0, 3);
      g.bindFramebuffer(g.FRAMEBUFFER, null); g.useProgram(both[1]); camera(U, 1, v.w, v.h);
      g.uniform1i(U.mist, 1); g.uniform1i(U.pic, 0); g.uniform3f(U.low, ...v.low);
      const want = v.board[0] / v.board[1], across = (v.board[0] * 2 * v.f) / Math.max(v.cam - v.board[2], 1); // how wide the picture is on screen now
      g.uniform2f(U.crop, Math.min(1, want / shape), Math.min(1, shape / want));
      g.uniform1f(U.fine, Math.max(0, Math.log2((dots * Math.min(1, want / shape)) / across) - 0.5));
      for (const n of ['light', 'reach', 'edge', 'swell', 'haze', 'spot', 'even', 'there', 'glint', 'core'] as const) g.uniform1f(U[n], v[n]);
      g.drawArrays(g.TRIANGLES, 0, 3);
    },
    wait() { g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); },
  };
}
