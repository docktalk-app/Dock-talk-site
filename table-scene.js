// The harbor in the evening: the scene behind the check-in at the table (table.js). Loaded only when somebody checks in.
// The Sample Kitchen's place on the water, the duckling, the token to spin, five of them around a plate, and the dessert under the lid.
window.tableScene=(cv,NAME)=>{'use strict';
/* ---------- small math ---------- */
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const V=(x,y,z)=>[x,y,z],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},vmix=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const M4={
 id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
 t:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],
 s:(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 rx(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},
 ry(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},
 rz(a){const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},
 of(...m){return m.reduce(M4.mul)},
 view(p,t){const f=norm(sub(t,p)),r=norm(cross(f,[0,1,0])),u=cross(r,f);return{f,r,u,m:[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,p),-dot(u,p),dot(f,p),1]}},
 persp(tanV,asp,sx,sy,n,f){const o=new Array(16).fill(0);o[0]=1/(tanV*asp);o[5]=1/tanV;o[8]=-sx;o[9]=-sy;o[10]=(f+n)/(n-f);o[11]=-1;o[14]=2*f*n/(n-f);return o},
 ortho(r,n,f){return[1/r,0,0,0,0,1/r,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]}
};
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(4711);
const col=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));

/* ---------- mesh builder: position, normal, color, kind ---------- */
class Mesh{
 constructor(ao){this.v=[];this.T=M4.id();this.st=[];this.ao=ao||0}
 push(...m){this.st.push(this.T);this.T=M4.of(this.T,...m);return this}
 pop(){this.T=this.st.pop();return this}
 vert(p,n,c,k){const T=this.T,x=T[0]*p[0]+T[4]*p[1]+T[8]*p[2]+T[12],y=T[1]*p[0]+T[5]*p[1]+T[9]*p[2]+T[13],z=T[2]*p[0]+T[6]*p[1]+T[10]*p[2]+T[14];
  const m=norm([T[0]*n[0]+T[4]*n[1]+T[8]*n[2],T[1]*n[0]+T[5]*n[1]+T[9]*n[2],T[2]*n[0]+T[6]*n[1]+T[10]*n[2]]);
  const a=this.ao&&!k?.55+.45*clamp((y-this.ao)/2.4,0,1):1;this.v.push(x,y,z,m[0],m[1],m[2],c[0]*a,c[1]*a,c[2]*a,k||0)}
 quad(a,b,c,d,co,k){const n=norm(cross(sub(b,a),sub(d,a)));for(const p of[a,b,c,a,c,d])this.vert(p,n,co,k)}
 tri(a,b,c,co,k){const n=norm(cross(sub(b,a),sub(c,a)));for(const p of[a,b,c])this.vert(p,n,co,k)}
 box(x,y,z,w,h,d,co,k){const a=x-w/2,b=x+w/2,e=y,f=y+h,g=z-d/2,i=z+d/2;
  this.quad([a,e,i],[b,e,i],[b,f,i],[a,f,i],co,k);this.quad([b,e,g],[a,e,g],[a,f,g],[b,f,g],co,k);
  this.quad([b,e,i],[b,e,g],[b,f,g],[b,f,i],co,k);this.quad([a,e,g],[a,e,i],[a,f,i],[a,f,g],co,k);this.quad([a,f,i],[b,f,i],[b,f,g],[a,f,g],co,k)}
 ball(x,y,z,a,b,c,co,k,n){n=n||14;const m=n>>1,P=(i,j)=>{const u=i/n*TAU,w=j/m*Math.PI,s=Math.sin(w);return[Math.cos(u)*s,Math.cos(w),Math.sin(u)*s]};
  const put=q=>this.vert([x+q[0]*a,y+q[1]*b,z+q[2]*c],[q[0]/a,q[1]/b,q[2]/c],co,k);
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);put(A);put(B);put(C);put(A);put(C);put(D)}}
 lathe(pr,co,k,n){n=n||24;for(let j=0;j<pr.length-1;j++){const p=pr[j],q=pr[j+1],dy=q[1]-p[1],dr=q[0]-p[0];const N=u=>[Math.cos(u)*dy,-dr,Math.sin(u)*dy];
   for(let i=0;i<n;i++){const u=i/n*TAU,w=(i+1)/n*TAU,A=[Math.cos(u)*p[0],p[1],Math.sin(u)*p[0]],B=[Math.cos(w)*p[0],p[1],Math.sin(w)*p[0]],C=[Math.cos(w)*q[0],q[1],Math.sin(w)*q[0]],D=[Math.cos(u)*q[0],q[1],Math.sin(u)*q[0]];
    const c=p[2]||co;this.vert(A,N(u),c,k);this.vert(B,N(w),c,k);this.vert(C,N(w),c,k);this.vert(A,N(u),c,k);this.vert(C,N(w),c,k);this.vert(D,N(u),c,k)}}}
}

/* ---------- shaders ---------- */
const SKY=`
uniform float uN,uT;uniform vec3 uSun,uMoon;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float e=max(d.y,0.);float w=.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz));w=w*w;
 vec3 hor=mix(mix(vec3(.23,.17,.30),vec3(1.05,.40,.13),w),mix(vec3(.022,.045,.13),vec3(.034,.062,.165),w),uN);
 vec3 mid=mix(mix(vec3(.13,.13,.30),vec3(.42,.16,.21),w),vec3(.010,.022,.078),uN);
 vec3 zen=mix(vec3(.026,.052,.19),vec3(.0030,.0065,.027),uN);
 vec3 c=mix(hor,mid,smoothstep(0.,.20,e));c=mix(c,zen,smoothstep(.10,.55,e));
 float s=max(dot(d,uSun),0.);c+=vec3(1.,.42,.12)*(pow(s,18.)*.45+pow(s,420.)*2.6)*(1.-uN);
 float m=max(dot(d,uMoon),0.);c+=vec3(.85,.86,.75)*(smoothstep(.99935,.9995,m)*2.8*(.72+.4*vn(d.xy*95.))+pow(m,160.)*.16+pow(m,12.)*.03)*uN;
 return c;}
vec3 tone(vec3 c){c=1.-exp(-c*1.35);return pow(c,vec3(1./2.2));}
vec3 dith(vec3 c,vec2 p){return c+(h21(p*.713)-.5)/160.;}
`;
const HEAD=`#version 300 es
precision highp float;precision highp int;
`;
const LIT=`
uniform vec3 uCam,uKey,uKeyC;uniform vec4 uL[4];uniform vec3 uLC[4];uniform float uFog,uClip,uMist;uniform mat4 uSM;uniform highp sampler2DShadow uShadow;
float shade(vec3 p,vec3 n){vec4 q=uSM*vec4(p+n*.06,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;
 float o=1./2048.,r=0.;s.z-=.0012;r+=texture(uShadow,s+vec3(-o,-o,0.)*.8);r+=texture(uShadow,s+vec3(o,-o,0.)*.8);r+=texture(uShadow,s+vec3(-o,o,0.)*.8);r+=texture(uShadow,s+vec3(o,o,0.)*.8);
 vec2 g=abs(q.xy);return mix(r*.25,1.,smoothstep(.85,1.,max(g.x,g.y)));}
vec3 lamps(vec3 p,vec3 n){vec3 r=vec3(0.);for(int i=0;i<4;i++){vec3 d=uL[i].xyz-p;float q=dot(d,d),a=clamp(1.-q/(uL[i].w*uL[i].w),0.,1.);r+=uLC[i]*a*a/(1.+q*.10)*(max(dot(n,normalize(d)),0.)*.85+.15);}return r;}
vec3 ambient(vec3 n){vec3 up=mix(vec3(.24,.25,.44),vec3(.036,.056,.135),uN),dn=mix(vec3(.26,.15,.13),vec3(.014,.018,.040),uN);return mix(dn,up,n.y*.5+.5);}
vec3 mist(vec3 c,vec3 p){return mix(c,mix(vec3(.20,.15,.24),vec3(.012,.024,.072),uN),uMist*max(smoothstep(-46.,-84.,p.z),smoothstep(70.,88.,abs(p.x+4.))));}
vec3 haze(vec3 c,vec3 p){vec3 d=p-uCam;float l=length(d);d/=l;d.y=.03;float f=1.-exp(-max(0.,l-uFog)*.0085);return mist(mix(c,sky(normalize(d)),f),p);}
`;
const SH={
 meshV:HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aK;uniform mat4 uVP,uM;out vec3 vP,vN,vC,vL;out float vK;
 void main(){vec4 p=uM*vec4(aP,1.);vP=p.xyz;vL=aP;vN=mat3(uM)*aN;vC=aC;vK=aK;gl_Position=uVP*p;}`,
 meshF:HEAD+SKY+LIT+`in vec3 vP,vN,vC,vL;in float vK;out vec4 o;
 void main(){if(uClip>.5&&vP.y<0.)discard;vec3 n=normalize(vN),v=normalize(uCam-vP);vec3 c;
 if(vK>2.5){c=vC*1.6;}
 else{float d=max(dot(n,uKey),0.);vec3 l=ambient(n)+uKeyC*d*(d>0.?shade(vP,n):0.)+lamps(vP,n);c=vC*l;c+=pow(1.-max(dot(n,v),0.),3.)*sky(reflect(-v,n))*.22;
  if(vK>.5){float t=vK-1.,on=smoothstep(t-.03,t+.03,uN);vec3 r=reflect(-v,n);c=mix(sky(normalize(vec3(r.x,abs(r.y)+.05,r.z)))*.75+.004,vC*(1.15+.25*vn(vP.xz*2.+vP.y)),on);}}
 c=haze(c,vP);o=vec4(dith(tone(c),gl_FragCoord.xy),1.);}`,
 groundF:HEAD+SKY+LIT+`in vec3 vP,vN,vC,vL;in float vK;out vec4 o;uniform sampler2D uAlb,uPool;uniform vec4 uBox;uniform vec4 uRing;uniform float uRingA,uPulse;
 void main(){if(uClip>.5&&vP.y<0.)discard;vec2 q=(vP.xz-uBox.xy)/uBox.zw;vec3 a=pow(texture(uAlb,q).rgb,vec3(2.2));float g=vn(vP.xz*3.)*.6+vn(vP.xz*11.)*.4;a*=.78+.44*g;
 vec3 n=normalize(vN);float d=max(dot(n,uKey),0.);vec3 c=a*(ambient(n)+uKeyC*d*shade(vP,n)+lamps(vP,n)+vec3(1.,.55,.20)*texture(uPool,q).r*1.5*smoothstep(.1,.75,uN));
 float r=distance(vP.xz,uRing.xy),w=fwidth(r)+.10;
 float line=1.-smoothstep(w,w*1.8,abs(r-uRing.z));float inside=smoothstep(uRing.z,uRing.z-7.,r)*step(r,uRing.z);
 float pu=uRing.z*fract(uPulse);float wave=(1.-smoothstep(0.,1.6,abs(r-pu)))*(1.-fract(uPulse))*step(.001,uPulse);
 c+=vec3(1.,.16,.09)*uRingA*(line*.9+(step(r,uRing.z)-inside)*.10+wave*.35);
 c=haze(c,vP);o=vec4(dith(tone(c),gl_FragCoord.xy),1.);}`,
 waterF:HEAD+SKY+LIT+`in vec3 vP,vN,vC,vL;in float vK;out vec4 o;uniform sampler2D uRefl;uniform vec2 uRes;uniform vec4 uRing;uniform float uRingA,uPulse;uniform vec4 uRip;
 vec2 slope(vec2 p,float t){vec2 s=vec2(0.);s+=vec2(.8,.6)*cos(dot(p,vec2(.8,.6))*.9+t*.9)*.35;s+=vec2(-.5,.86)*cos(dot(p,vec2(-.5,.86))*1.7+t*1.3)*.30;s+=vec2(.96,-.28)*cos(dot(p,vec2(.96,-.28))*3.1+t*1.9)*.22;
  float e=.12;vec2 q=p*1.6+t*.22;s+=vec2(vn(q+vec2(e,0.))-vn(q-vec2(e,0.)),vn(q+vec2(0.,e))-vn(q-vec2(0.,e)))*2.2;q=p*4.3-t*.31;s+=vec2(vn(q+vec2(e,0.))-vn(q-vec2(e,0.)),vn(q+vec2(0.,e))-vn(q-vec2(0.,e)))*1.3;return s;}
 void main(){vec3 d=vP-uCam;float L=length(d);vec3 v=-d/L;float k=1./(1.+L*.018);vec2 s=slope(vP.xz,uT)*.055*k;
 if(uRip.w>.0){vec2 q=vP.xz-uRip.xy;float r=length(q);s+=q/(r+.01)*sin(r*5.-uT*4.)*.10*exp(-r*.55)*uRip.w;}
 vec3 n=normalize(vec3(-s.x,1.,-s.y));vec2 uv=gl_FragCoord.xy/uRes+vec2(s.x*.55,s.y*.9-abs(s.x)*.25);vec3 rf=texture(uRefl,clamp(uv,.002,.998)).rgb;
 float F=.05+.95*pow(1.-clamp(dot(n,v),0.,1.),3.2);vec3 deep=mix(vec3(.030,.065,.120),vec3(.0045,.013,.036),uN);
 vec3 r=reflect(-v,n);vec3 gl=vec3(1.,.50,.18)*pow(max(dot(r,uSun),0.),220.)*2.2*(1.-uN)+vec3(.72,.78,.85)*pow(max(dot(r,uMoon),0.),340.)*1.7*uN;
 vec3 c=mix(tone(deep),rf,clamp(F*.92+.12,0.,1.))+gl*k*1.3;
 float rr=distance(vP.xz,uRing.xy),w=fwidth(rr)+.10;float line=1.-smoothstep(w,w*1.8,abs(rr-uRing.z));c+=vec3(.9,.18,.10)*uRingA*(line*.7+step(rr,uRing.z)*.03);
 float f=1.-exp(-max(0.,L-uFog)*.0085);vec3 hd=normalize(vec3(d.x,.03*L,d.z));c=mix(c,tone(sky(hd)),f);c=mix(c,tone(mist(vec3(0.),vP)),uMist*max(smoothstep(-46.,-84.,vP.z),smoothstep(70.,88.,abs(vP.x+4.))));o=vec4(dith(c,gl_FragCoord.xy),1.);}`,
 skyV:HEAD+`out vec2 vQ;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vQ=p;gl_Position=vec4(p,1.,1.);}`,
 skyF:HEAD+SKY+`in vec2 vQ;out vec4 o;uniform vec3 uR,uU,uF;uniform vec4 uPr;uniform float uFlip;
 void main(){vec3 d=normalize(uR*((vQ.x-uPr.z)/uPr.x)+uU*((vQ.y-uPr.w)/uPr.y)+uF);d.y*=uFlip;vec3 c=sky(d);
 if(d.y>.0){vec2 q=d.xz/(d.y+.16);float n=vn(q*vec2(1.1,2.4)+uT*.008)*.55+vn(q*vec2(2.7,5.6)-uT*.01)*.3+vn(q*vec2(6.,12.))*.15;float cl=smoothstep(.50,.82,n)*smoothstep(.015,.14,d.y)*smoothstep(.75,.25,d.y);
  c=mix(c,c*mix(vec3(1.55,1.12,1.05),vec3(1.5,1.55,1.65),uN)+mix(vec3(.10,.035,.03),vec3(.002,.004,.011),uN),cl*.75);
  vec2 st=vec2(atan(d.x,d.z)*70.,d.y*95.);vec2 id=floor(st);float r=h21(id);vec2 f=fract(st)-.5-(vec2(h21(id+7.),h21(id+13.))-.5)*.6;float a=smoothstep(.955,1.,r)*smoothstep(.13,.0,length(f))*(.55+.45*sin(uT*(1.+r*2.)+r*90.));c+=vec3(.8,.88,1.)*a*uN*uN*smoothstep(.04,.3,d.y)*(1.-cl)*1.1;}
 o=vec4(dith(tone(c),gl_FragCoord.xy),1.);}`,
 depthF:HEAD+`void main(){}`,
 glowV:HEAD+`layout(location=0)in vec2 aQ;layout(location=1)in vec4 iP;layout(location=2)in vec4 iC;uniform mat4 uVP;uniform vec2 uPP;uniform float uN,uFogA,uDim;uniform vec3 uCam;out vec2 vQ;out vec3 vC;
 void main(){vec4 p=uVP*vec4(iP.xyz,1.);float a=iC.a<0.?1.:smoothstep(iC.a-.04,iC.a+.04,uN);float L=distance(uCam,iP.xyz);a*=exp(-max(0.,L-uFogA)*.006);p.xy+=aQ*uPP*iP.w;p.z-=.004*p.w;vQ=aQ;vC=iC.rgb*a*(iC.a==-1.?1.:uDim);gl_Position=p;}`,
 glowF:HEAD+`in vec2 vQ;in vec3 vC;out vec4 o;void main(){float r=length(vQ);float g=max(0.,1.-r);float w=max(vC.r,max(vC.g,vC.b));o=vec4(vC*(g*g*g*.75+smoothstep(.20,.10,r)*.9)+w*w*smoothstep(.13,.05,r)*vec3(.45,.38,.32),1.);}`,
 texV:HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;uniform mat4 uVP,uM;out vec2 vU;out vec3 vP;void main(){vec4 p=uM*vec4(aP,1.);vP=p.xyz;vU=aU;gl_Position=uVP*p;}`,
 texF:HEAD+SKY+LIT+`in vec2 vU;in vec3 vP;out vec4 o;uniform sampler2D uTex;uniform vec3 uNor;uniform vec4 uTint;void main(){vec4 t=texture(uTex,vU);if(t.a<.5)discard;vec3 c=pow(t.rgb,vec3(2.2));c=mix(c*(ambient(uNor)+uKeyC*max(dot(uNor,uKey),0.)+lamps(vP,uNor)),c*uTint.rgb,uTint.a);c=haze(c,vP);o=vec4(tone(c),1.);}`,
 metalF:HEAD+SKY+LIT+`in vec3 vP,vN,vC,vL;in float vK;out vec4 o;uniform sampler2D uAlb,uHgt;uniform mat4 uM;uniform float uCoin,uGhost;
 vec3 env(vec3 d){vec3 c=sky(normalize(vec3(d.x,abs(d.y)*.8+.05,d.z)))*1.3;if(d.y<0.)c*=.35;c+=vec3(1.,.70,.36)*(pow(max(dot(d,normalize(vec3(.55,.62,-.55))),0.),14.)*1.9+pow(max(dot(d,normalize(vec3(-.7,.35,-.5))),0.),34.)*2.6+pow(max(dot(d,normalize(vec3(.15,.95,.1))),0.),10.)*.9);c+=vec3(.35,.5,1.)*pow(max(dot(d,normalize(vec3(-.6,.2,.75))),0.),10.)*.55;
  float b=smoothstep(.05,.0,abs(d.y-.42-.06*sin(d.x*5.)));c+=vec3(1.,.72,.4)*b*step(.55,fract(atan(d.x,d.z)*5.))*.9;return c;}
 void main(){vec3 n=normalize(vN),v=normalize(uCam-vP);vec3 b=vC;float met=1.;
 if(uCoin>.5){if(abs(vK-.25)<.01){float s=vL.z>0.?1.:-1.;vec2 uv=vec2(vL.x*s,-vL.y)*.5+.5;float e=.0045;float hx=texture(uHgt,uv+vec2(e,0.)).r-texture(uHgt,uv-vec2(e,0.)).r,hy=texture(uHgt,uv+vec2(0.,e)).r-texture(uHgt,uv-vec2(0.,e)).r;
   float h=texture(uHgt,uv).r;met=smoothstep(.25,.6,h);b=mix(vec3(.60,.022,.012),vec3(1.,.66,.27),met);vec3 ln=normalize(vec3(-hx*s*.95,hy*.95,s));n=normalize(mat3(uM)*ln);}
  else{b=vec3(1.,.66,.27);float a=atan(vL.y,vL.x);if(vK<.1){vec3 ln=normalize(vec3(vL.xy,0.)+vec3(-sin(a),cos(a),0.)*sin(a*110.)*.45);n=normalize(mat3(uM)*ln);}}}
 vec3 r=reflect(-v,n);float f=pow(1.-max(dot(n,v),0.),5.);vec3 l=ambient(n)+uKeyC*max(dot(n,uKey),0.)+lamps(vP,n);
 vec3 c=mix(b*(l*.9+.22)+env(r)*(.10+.5*f),env(r)*mix(b,vec3(1.),f)+b*(l*.22+.05),met);c=haze(c,vP);if(uGhost>0.)c=mix(c,vec3(.02,.035,.09),uGhost);o=vec4(tone(c),1.);}`,
 beamV:HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;uniform mat4 uVP,uM;out vec2 vU;void main(){vU=aU;gl_Position=uVP*uM*vec4(aP,1.);}`,
 beamF:HEAD+`in vec2 vU;out vec4 o;uniform vec3 uCo;void main(){float w=1.-abs(vU.y*2.-1.);o=vec4(uCo*w*w*pow(1.-vU.x,1.6),1.);}`
};

/* ---------- the town ---------- */
const KIT=[10,8],GY=.5,DECK=.9,TABLE=[10,DECK,19.2],TY=DECK+1.35,HOME=[-62,-31],BOX=[-100,-90,190,125];
const shore=x=>13.4+2.6*Math.sin(x*.075+.6)+1.6*Math.sin(x*.19+1);
function spline(p,n){const o=[];const g=i=>p[clamp(i,0,p.length-1)];for(let i=0;i<p.length-1;i++)for(let k=0;k<n;k++){const t=k/n,a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}o.push(p[p.length-1]);return line(o)}
function line(pts){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,L,len:L[L.length-1],at(s){s=clamp(s,0,this.len);let i=1;while(i<L.length-1&&L[i]<s)i++;const t=(s-L[i-1])/((L[i]-L[i-1])||1),a=pts[i-1],b=pts[i];return[mix(a[0],b[0],t),mix(a[1],b[1],t)]}}}
const ROADS=[spline([[-60,-23.5],[-49,-18.5],[-37,-21],[-25,-14],[-13,-9.5],[-3,-3.5],[4.5,1.6]],16),
 spline([[86,-16],[64,-10],[48,-5],[36,-8],[25,-4],[16,-1],[9,2.2]],16),
 spline([[-10,-84],[0,-62],[7,-48],[1,-34],[8,-20],[9,-9],[7,2]],16),
 spline([[-100,-32],[-80,-27],[-60,-23.5]],10)];
function nearRoad(x,z){let b=1e9,r=0,k=0;ROADS.forEach((R,i)=>R.pts.forEach((p,j)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<b){b=d;r=i;k=j}}));return{d:b,r,k}}
const glows=[];const glow=(x,y,z,s,c,t)=>glows.push(x,y,z,s,c[0],c[1],c[2],t===undefined?-2:t);
const HOUSES=[];
function town(){
 let m=new Mesh(GY);const props=new Mesh(),WARM=col('#FFC065'),TRIM=col('#E9E4D8'),WOOD=col('#7E6650'),DARK=col('#2A2622');
 const walls=['#A79C8C','#8E8373','#C9C2B4','#E2DDD0','#5F6E80','#97513F','#B9A98F','#46586E'].map(col),roofs=['#4C4744','#5A4A40','#3B4350','#6B5B4C'].map(col);
 const win=(x,y,z,w,h,ry,t,c)=>{m.push(M4.t(x,y,z),M4.ry(ry));m.quad([-w/2-.12,-.12,.02],[w/2+.12,-.12,.02],[w/2+.12,h+.12,.02],[-w/2-.12,h+.12,.02],TRIM);m.quad([-w/2,0,.05],[w/2,0,.05],[w/2,h,.05],[-w/2,h,.05],c||WARM,1+t);
  m.box(0,0,.06,.07,h,.04,TRIM);m.box(0,h*.5,.06,w,.06,.04,TRIM);m.pop()};
 function roof(w,d,y,r,co,over){const a=w/2+over,b=d/2+over,k=.22;m.quad([-a,y-over*.6,b],[a,y-over*.6,b],[a,y+r,0],[-a,y+r,0],co);m.quad([a,y-over*.6,-b],[-a,y-over*.6,-b],[-a,y+r,0],[a,y+r,0],co);
  for(const s of[1,-1]){m.quad([s*a,y-over*.6-k,b],[s*a,y-over*.6,b],[s*a,y+r,0],[s*a,y+r-k,0],TRIM);m.quad([s*a,y-over*.6-k,-b],[s*a,y-over*.6,-b],[s*a,y+r,0],[s*a,y+r-k,0],TRIM)}}
 function house(x,z,ry,o){const w=o.w,d=o.d,h=o.h,c=o.c;m.push(M4.t(x,GY,z),M4.ry(ry));m.box(0,-.4,0,w,h+.4,d,c);
  for(const s of[1,-1]){const X=s*w/2;s>0?m.tri([X,h,d/2],[X,h,-d/2],[X,h+o.r,0],c):m.tri([X,h,-d/2],[X,h,d/2],[X,h+o.r,0],c)}
  roof(w,d,h,o.r,o.rc,.35);m.box(w*.24,h+o.r*.35,-d*.16,.7,o.r*.9+.5,.7,col('#8A5A4A'));
  const T=()=>o.thr!==undefined?o.thr:.06+rnd()*1.05;
  m.box(0,0,d/2+.03,1,1.9,.1,o.door||col('#8E2A1E'));m.box(0,-.1,d/2+.5,1.8,.22,1,WOOD);
  const n=w>5?2:1;for(let i=0;i<n;i++)for(const s of[1,-1]){win(s*(1.45+i*1.5),.75,d/2,.95,1.15,0,T());if(h>3.4)win(s*(1.0+i*1.5),2.42,d/2,.8,.95,0,T())}
  for(const s of[1,-1]){win(s*w/2,.75,.0,1,1.15,s*Math.PI/2,T());if(h>3.4)win(s*w/2,2.42,0,.85,.95,s*Math.PI/2,T())}
  for(const s of[1,-1])win(s*w*.26,.8,-d/2,.95,1.1,Math.PI,T());
  m.pop();
  const f=[Math.sin(ry),Math.cos(ry)],t=o.thr!==undefined?o.thr:.15+rnd()*.5;glow(x+f[0]*(d/2+.4),GY+2.3,z+f[1]*(d/2+.4),o.thr!==undefined?2.2:1.5,[.62,.32,.10],t);pools.push([x+f[0]*(d/2+1.4),z+f[1]*(d/2+1.4),4.5,.55]);shades.push([x,z,w+1,d+1,ry])}
 const pools=[],shades=[],trees=[];
 /* home */
 house(HOME[0],HOME[1],.35,{w:6,d:4.6,h:3.7,r:2.1,c:col('#D9D2C2'),rc:roofs[2],door:col('#D4321F'),thr:.02});
 HOUSES.push({x:HOME[0],z:HOME[1],r:0,k:0,home:1});
 /* houses along the roads */
 const ok=(x,z,g)=>Math.hypot(x-KIT[0],z-KIT[1])>14&&z<shore(x)-6&&HOUSES.every(h=>Math.hypot(h.x-x,h.z-z)>g);
 for(let r=0;r<3;r++){const R=ROADS[r];for(let s=r?10:9;s<R.len-9;s+=3.2)for(const sd of[1,-1]){const a=R.at(s),b=R.at(s+.5),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),nx=-dz/l*sd,nz=dx/l*sd,o=6.1+rnd()*1.6,x=a[0]+nx*o,z=a[1]+nz*o;
   if(!ok(x,z,8.4)||nearRoad(x,z).d<5.7||Math.abs(x)>84)continue;const big=rnd()>.45;
   house(x,z,Math.atan2(-nx,-nz)+(rnd()-.5)*.12,{w:big?6+rnd():4.6+rnd()*.8,d:4+rnd()*.9,h:big?3.5+rnd()*.4:2.6+rnd()*.5,r:1.7+rnd()*.8,c:walls[rnd()*walls.length|0],rc:roofs[rnd()*roofs.length|0]});HOUSES.push({x,z,r,k:nearRoad(x,z).k})}}
 for(let i=0;i<260;i++){const x=-88+rnd()*170,z=-80+rnd()*88,n=nearRoad(x,z);if(!ok(x,z,9.5)||n.d<13)continue;house(x,z,rnd()*6.28,{w:5+rnd()*1.6,d:4+rnd(),h:2.7+rnd(),r:1.8+rnd()*.7,c:walls[rnd()*walls.length|0],rc:roofs[rnd()*roofs.length|0]});HOUSES.push({x,z,far:1})}
 /* trees */
 const tree=(x,z,s)=>{const g=vary(rnd()>.4?'#4E6242':'#5F6B3E');m.push(M4.t(x,GY,z),M4.s(s));m.box(0,-.2,0,.3,1.4,.3,WOOD);if(rnd()>.45){for(let i=0;i<3;i++)m.lathe([[1.5-i*.38,.9+i*1.05],[0,2.7+i*1.05]],g,0,8)}else{m.ball(0,2.3,0,1.4,1.35,1.4,g,0,9);m.ball(.7,1.8,.5,.9,.85,.9,g,0,8)}m.pop();shades.push([x,z,1.9*s,1.9*s,0])};
 const vary=h=>col(h).map(v=>v*(.75+rnd()*.5));
 for(let i=0;i<760&&trees.length<330;i++){const x=-96+rnd()*184,z=-86+rnd()*96;if(z>shore(x)-5||nearRoad(x,z).d<3.4||HOUSES.some(h=>Math.hypot(h.x-x,h.z-z)<4.6)||trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<2.3)||Math.hypot(x-10,z-8)<10||Math.hypot(x+57,z+20)<7)continue;trees.push([x,z]);tree(x,z,.75+rnd()*.7)}
 /* street lamps */
 for(let r=0;r<3;r++){const R=ROADS[r];for(let s=6;s<R.len-3;s+=11){const a=R.at(s),b=R.at(s+.5),l=Math.hypot(b[0]-a[0],b[1]-a[1]),sd=(s/11|0)%2?1:-1,x=a[0]-(b[1]-a[1])/l*2.5*sd,z=a[1]+(b[0]-a[0])/l*2.5*sd;
  m.box(x,GY-.2,z,.13,3.5,.13,DARK);m.box(x,GY+3.2,z,.44,.10,.44,DARK);m.ball(x,GY+3.05,z,.17,.2,.17,col('#FFD08A'),1.22,8);glow(x,GY+3.05,z,1.7,[.85,.46,.16],.22);pools.push([x,z,6.4,1])}}
 /* picket fence at home */
 for(let i=0;i<9;i++){m.box(-66.5+i*.75,GY-.1,-24.6-i*.22,.12,1,.1,TRIM)}m.push(M4.t(-63.5,GY+.55,-25.5),M4.ry(.285));m.box(0,0,0,6.4,.1,.07,TRIM);m.pop();
 /* The Sample Kitchen */
 const S=col('#EFE9DC'),RED=col('#C22E1D');m.push(M4.t(KIT[0],GY,KIT[1]));
 m.box(0,-1.5,0,13,5.9,8.6,S);for(const s of[1,-1]){const X=s*6.5;s>0?m.tri([X,4.4,4.3],[X,4.4,-4.3],[X,7.4,0],S):m.tri([X,4.4,-4.3],[X,4.4,4.3],[X,7.4,0],S)}
 roof(13,8.6,4.4,3,col('#39424F'),.55);m.box(3.6,5.2,1.2,1,2.9,1,col('#8A5A4A'));
 for(let i=0;i<5;i++)win(-4.8+i*2.4,.9,4.3,1.8,2.0,0,-.2);for(let i=0;i<2;i++)for(const s of[1,-1])win(s*(2.6+i*2.3),.9,-4.3,1.6,1.9,Math.PI,-.2);
 m.box(0,0,-4.34,1.7,2.5,.12,RED);for(const s of[1,-1])for(let i=0;i<2;i++)win(s*6.5,.9,(i?1:-1)*2,1.7,1.9,s*Math.PI/2,-.2);
 for(let i=0;i<13;i++){const x=-6+i,c=i%2?col('#F6F1E6'):RED;m.quad([x-.5,3.15,5.7],[x+.5,3.15,5.7],[x+.5,3.75,4.3],[x-.5,3.75,4.3],c);m.quad([x-.5,2.85,5.7],[x+.5,2.85,5.7],[x+.5,3.15,5.7],[x-.5,3.15,5.7],c);m.quad([x+.5,3.15,-5.7],[x-.5,3.15,-5.7],[x-.5,3.75,-4.3],[x+.5,3.75,-4.3],c);m.quad([x+.5,2.85,-5.7],[x-.5,2.85,-5.7],[x-.5,3.15,-5.7],[x+.5,3.15,-5.7],c)}
 m.box(0,3.95,5.05,7.6,1.35,.2,col('#10151F'));m.box(0,3.95,-5.05,7.6,1.35,.2,col('#10151F'));m.pop();
 for(const z of[2.6,14])glow(10,3.4,z,7,[.42,.20,.06],.05);for(const x of[2.6,17.4])glow(x,2.6,8,5,[.4,.19,.06],.05);
 pools.push([10,1,10,1.2],[1,8,7,.8],[19,8,7,.8]);shades.push([10,8,14.5,10,0]);
 /* deck over the water */
 for(let i=0;i<22;i++){const z=12.6+i*.5,k=.8+rnd()*.35;m.box(10,DECK-.18,z,17,.18,.46,col('#A08668').map(v=>v*k))}
 for(let i=0;i<34;i++){const x=1.75+i*.5;if(i%4===0){m.box(x,-2.5,23.2,.28,3.6,.28,WOOD);m.box(x,-2.5,17,.28,3.3,.28,WOOD)}}
 for(const [x,z,w,d] of[[10,23.35,17,.1],[1.6,18.3,.1,10.2],[18.4,18.3,.1,10.2]]){m.box(x,DECK+.85,z,w,.1,d,TRIM);m.box(x,DECK+.42,z,w,.05,d,TRIM)}
 for(let i=0;i<=8;i++)m.box(1.6+i*2.1,DECK,23.35,.14,.95,.14,TRIM);for(const x of[1.6,18.4])for(let i=0;i<5;i++)m.box(x,DECK,14+i*2.2,.14,.95,.14,TRIM);
 /* string lights */
 const wire=(a,b,sag)=>{const n=26;let p=a;for(let i=1;i<=n;i++){const t=i/n,q=vmix(a,b,t);q[1]-=sag*4*t*(1-t);m.quad([p[0],p[1]-.02,p[2]],[q[0],q[1]-.02,q[2]],[q[0],q[1]+.02,q[2]],[p[0],p[1]+.02,p[2]],DARK);if(i%2&&i<n){m.ball(q[0],q[1]-.15,q[2],.1,.13,.1,col('#FFD490'),3,6);glow(q[0],q[1]-.15,q[2],.62,[.95,.55,.22])}p=q}};
 for(const x of[1.6,18.4])m.box(x,DECK,23.3,.18,5.2,.18,WOOD);wire([1.6,6,23.3],[18.4,6,23.3],1.1);wire([1.6,6,23.3],[7,4.8,12.7],.7);wire([18.4,6,23.3],[13,4.8,12.7],.7);wire([10,5.9,12.7],[1.6,6,23.3],.9);
 /* tables */
 const table=(x,z)=>{m.push(M4.t(x,DECK,z));m.lathe([[.0,1.22],[1.5,1.22],[1.55,1.28],[1.5,1.35],[0,1.35]],col('#F3EEE3'),0,36);m.lathe([[1.52,.75],[1.54,1.3]],col('#F8F5EC'),0,36);m.lathe([[.16,0],[.16,1.2]],WOOD,0,8);m.lathe([[.8,0],[.75,.12],[0,.14]],WOOD,0,16);m.pop()};
 const candle=(x,y,z,own)=>{m.lathe([[.13,0],[.15,.38]].map(p=>[p[0],p[1]]),col('#000000'),0,4);m.push(M4.t(x,y,z));m.lathe([[0,.01],[.15,.02],[.17,.34]],col('#D8762C'),3,14);m.ball(0,.44,0,.045,.10,.045,col('#FFE3A6'),3,8);m.pop();if(!own)glow(x,y+.42,z,.95,[.95,.5,.16])};
 table(TABLE[0],TABLE[2]);
 for(const[x,z]of[[4.4,16.2],[15.8,16.4],[4.6,21],[15.6,21]]){table(x,z);candle(x,TY,z);for(const s of[1,-1]){m.box(x+s*2.2,DECK,z,.8,.8,.8,RED);m.box(x+s*2.6,DECK,z,.12,1.7,.8,RED)}}
 /* plate and tacos, glass: they leave the table when the tokens are counted */
 const all=m;m=props;candle(TABLE[0]+1.02,TY,TABLE[2]+.42,1);
 m.push(M4.t(TABLE[0]-.92,TY,TABLE[2]+.28));m.lathe([[0,.03],[.32,.03],[.46,.08],[.46,.05],[.3,0]],col('#FFFFFF'),0,26);
 for(const s of[-1,1]){m.push(M4.t(s*.13,.05,0),M4.ry(.35));m.ball(0,.13,0,.05,.13,.24,col('#5E9A3A'),0,10);m.ball(.02,.12,0,.06,.09,.2,col('#C8402A'),0,10);m.ball(-.07,.11,0,.035,.17,.27,col('#F0B24A'),0,12);m.ball(.07,.11,0,.035,.16,.27,col('#E9A53D'),0,12);m.pop()}m.pop();
 m.push(M4.t(TABLE[0]-.55,TY,TABLE[2]+.95));m.lathe([[.13,.0],[.16,.42]],col('#E88A6A'),0,14);m.lathe([[0,.36],[.155,.36]],col('#FFB08A'),0,14);m.pop();
 m=all;
 /* dock, boats */
 for(let i=0;i<26;i++)m.box(28,.75,12+i*.7,2.4,.14,.62,col('#94795B').map(v=>v*(.8+rnd()*.35)));for(let i=0;i<5;i++)for(const s of[1,-1])m.box(28+s*1.2,-2,14+i*3.8,.26,4,.26,WOOD);
 m.box(28,.8,29.6,.16,2.6,.16,DARK);m.ball(28,3.5,29.6,.2,.24,.2,col('#FFD08A'),3,8);glow(28,3.5,29.6,2.1,[.85,.46,.16]);
 const boat=(x,z,ry,s,c,mast)=>{m.push(M4.t(x,-.1,z),M4.ry(ry),M4.s(s));const h=col(c),W=col('#F4F0E6'),P=[[0,2.6],[.75,1.2],[.85,-.6],[.65,-2]];for(let i=0;i<3;i++)for(const q of[1,-1]){const a=P[i],b=P[i+1],y0=.9-(i?0:.0);const A=[q*a[0],1+(i===0?.25:0),a[1]],B=[q*b[0],1,b[1]],C=[q*b[0]*.6,-.2,b[1]],D=[q*a[0]*.6,-.2,a[1]*.92];q>0?m.quad(A,B,C,D,h):m.quad(B,A,D,C,h);m.tri([0,.92,a[1]],q>0?[b[0],1,b[1]]:[a[0]*q,1,a[1]],q>0?[a[0],1,a[1]]:[b[0]*q,1,b[1]],W);m.tri([0,.92,a[1]],q>0?[0,.92,b[1]]:[b[0]*q,1,b[1]],q>0?[b[0],1,b[1]]:[0,.92,b[1]],W)}
   m.quad([-.65,1,-2],[.65,1,-2],[.4,-.2,-2],[-.4,-.2,-2],h);if(mast){m.box(0,.9,.3,.09,6,.09,W);m.tri([0,6.5,.22],[0,1.7,.22],[0,1.7,-1.9],W);m.tri([0,6.5,.22],[0,1.7,-1.9],[0,1.7,.22],W);m.tri([0,5.9,.42],[0,1.4,2.4],[0,1.7,.42],col('#C9402C'));m.tri([0,5.9,.42],[0,1.7,.42],[0,1.4,2.4],col('#C9402C'))}else m.box(0,.9,-.3,1,.9,1.3,W);m.pop()};
 boat(32,17,.15,1,'#1E3A5F',1);boat(24.4,22,2.9,.9,'#A83222',0);boat(-9,29,1.2,1.05,'#EDE8DC',1);boat(52,38,-.8,1.1,'#274A6E',1);boat(-26,40,.5,1,'#A83222',1);boat(2,50,1.9,1.1,'#EDE8DC',1);
 for(const[x,z]of[[32,17],[-9,29],[52,38],[-26,40],[2,50]])glow(x,6.9,z,1,[.8,.7,.5],.3);
 /* lighthouse */
 const LX=LIGHT[0],LZ=LIGHT[2];m.push(M4.t(LX,0,LZ));m.ball(0,-1,0,9,2.4,6,col('#5C5A5E'),0,12);m.ball(4,-.9,1,5,1.9,4,col('#4E4D52'),0,9);
 const W=col('#F1ECE1');m.lathe([[2.3,1],[2.0,3.8]],W);m.lathe([[2.0,3.8],[1.75,6.4]],RED);m.lathe([[1.75,6.4],[1.5,9]],W);m.lathe([[1.5,9],[2,9.1],[2,9.35],[0,9.4]],DARK);m.lathe([[.9,9.4],[.9,10.9]],col('#FFD893'),3,12);m.lathe([[1.35,10.9],[0,12.1]],RED,0,14);m.pop();glow(LX,10.2,LZ,5.5,[1,.75,.4]);
 return{m,props,pools,shades}}
const LIGHT=[-14,10.2,62];

/* duckling, coin, cake, cloche */
function duckMesh(){const m=new Mesh(),Y=col('#FFC93A'),Y2=col('#F5B321'),O=col('#F07A1E'),K=col('#10151F'),R=col('#D4321F');
 m.ball(0,.74,-.02,.56,.47,.70,Y,0,22);m.ball(0,1.0,-.66,.2,.17,.26,Y2,0,12);m.ball(0,1.5,.34,.42,.41,.42,Y,0,20);m.ball(0,1.93,.3,.07,.12,.09,Y,0,8);
 m.ball(0,1.42,.80,.21,.06,.24,O,0,14);m.ball(0,1.36,.76,.17,.05,.18,col('#C95C12'),0,12);
 for(const s of[1,-1]){m.ball(s*.23,1.6,.66,.07,.095,.06,K,0,10);m.ball(s*.215,1.635,.715,.022,.026,.018,[1,1,1],3,6);m.push(M4.t(s*.5,.80,-.06),M4.rz(s*-.18));m.ball(0,0,0,.13,.29,.44,Y2,0,14);m.pop();m.box(s*.2,.06,.02,.09,.35,.09,O);m.ball(s*.2,.06,.14,.17,.055,.25,O,0,10)}
 m.ball(0,1.15,.2,.385,.10,.40,R,0,18);m.push(M4.t(.18,1.04,.56),M4.rx(.35),M4.rz(.3));m.ball(0,-.08,0,.09,.17,.04,R,0,8);m.pop();return m}
function stoolMesh(){const m=new Mesh();m.lathe([[.62,-.14],[.66,-.07],[.62,0],[0,.02]],col('#C22E1D'),0,24);m.lathe([[.09,-.95],[.09,-.1]],col('#7E6650'),0,8);m.lathe([[.5,-.95],[.45,-.88],[0,-.86]],col('#7E6650'),0,18);return m}
function coinMesh(){const m=new Mesh(),W=[1,1,1],n=72;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(t,r,z)=>[Math.cos(t)*r,Math.sin(t)*r,z];
  for(const s of[1,-1]){const N=[0,0,s];for(const q of[[0,0,s*.085],p(a,.93,s*.085),p(b,.93,s*.085)])m.vert(q,N,W,.25);
   for(const[t,r,z,k]of[[a,.93,.085,0],[b,.93,.085,0],[b,1,.06,1],[a,.93,.085,0],[b,1,.06,1],[a,1,.06,1]])m.vert(p(t,r,z*s),norm([Math.cos(t)*(k?1.4:.5),Math.sin(t)*(k?1.4:.5),s]),W,.5)}
  for(const[t,z]of[[a,-.06],[b,-.06],[b,.06],[a,-.06],[b,.06],[a,.06]])m.vert(p(t,1,z),p(t,1,0),W,0)}return m}
function cakeMesh(){const m=new Mesh(),W=col('#FFFFFF'),C=col('#FFF3DC'),J=col('#D4321F'),S=col('#E9B873'),G=col('#3F8A3A'),R=.62,a0=1.02,a1=2.12,n=10;
 m.lathe([[.5,0],[.74,.06],[.72,.08],[.52,.03],[0,.03]],W,0,40);
 const lay=[[.05,.17,S],[.17,.21,J],[.21,.34,S],[.34,.38,C],[.38,.46,C]],P=(a,y,r=R)=>[Math.cos(a)*r,y,.30-Math.sin(a)*r];
 for(const[y0,y1,c]of lay){for(let i=0;i<n;i++){const a=mix(a0,a1,i/n),b=mix(a0,a1,(i+1)/n);m.quad(P(b,y0),P(a,y0),P(a,y1),P(b,y1),y1>.3?C:c)}m.quad(P(0,y0,0),P(a0,y0),P(a0,y1),P(0,y1,0),c);m.quad(P(a1,y0),P(0,y0,0),P(0,y1,0),P(a1,y1),c)}
 for(let i=0;i<n;i++){const a=mix(a0,a1,i/n),b=mix(a0,a1,(i+1)/n);m.tri(P(0,.46,0),P(a,.46),P(b,.46),C)}
 for(let i=0;i<6;i++){const p=P(mix(a0+.1,a1-.1,i/5),.47,.54);m.ball(p[0],p[1],p[2],.062,.055,.062,W,0,10)}
 m.push(M4.t(0,.50,-.10));m.ball(0,.10,0,.115,.14,.115,J,0,16);for(let i=0;i<5;i++){const a=i/5*TAU;m.ball(Math.cos(a)*.06,.225,Math.sin(a)*.06,.06,.014,.03,G,0,8)}m.pop();
 for(const[x,z]of[[-.42,.12],[.45,.02],[.38,-.28]])m.ball(x,.10,z,.055,.055,.055,col('#3B4E8C'),0,10);return m}
function clocheMesh(){const m=new Mesh(),W=[.86,.89,.95],p=[];for(let i=0;i<=20;i++){const a=i/20*Math.PI/2;p.push([Math.cos(a)*.86+.0001,Math.sin(a)*.80+.05])}
 for(let j=0;j<20;j++){const n=44;for(let i=0;i<n;i++){const q=(u,k)=>{const a=k/20*Math.PI/2,c=Math.cos(a);return[[Math.cos(u)*c*.86,Math.sin(a)*.80+.05,Math.sin(u)*c*.86],norm([Math.cos(u)*c/.86,Math.sin(a)/.8,Math.sin(u)*c/.86])]},u=i/n*TAU,w=(i+1)/n*TAU;for(const[t,k]of[[u,j],[w,j],[w,j+1],[u,j],[w,j+1],[u,j+1]]){const[a,b]=q(t,k);m.vert(a,b,W,0)}}}
 m.lathe([[.92,0],[.95,.03],[.92,.07],[.85,.08]],W,0,44);m.lathe([[.05,.84],[.06,.93]],W,0,12);m.ball(0,1.0,0,.12,.10,.12,W,0,16);return m}

/* ---------- pictures drawn once: ground, card, coin, sign ---------- */
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function groundTex(t){const W=2560,H=Math.round(W*BOX[3]/BOX[2]),k=W/BOX[2],[c,g]=canvas(W,H),[c2,p]=canvas(W>>1,H>>1);
 g.scale(k,k);g.translate(-BOX[0],-BOX[1]);g.fillStyle='#6F7A4C';g.fillRect(BOX[0],BOX[1],BOX[2],BOX[3]);
 for(let i=0;i<420;i++){const x=BOX[0]+rnd()*BOX[2],z=BOX[1]+rnd()*BOX[3],r=4+rnd()*12,q=g.createRadialGradient(x,z,0,x,z,r),a=['112,132,72','134,132,84','86,108,66','150,140,92'][rnd()*4|0];q.addColorStop(0,`rgba(${a},.55)`);q.addColorStop(1,`rgba(${a},0)`);g.fillStyle=q;g.fillRect(x-r,z-r,r*2,r*2)}
 for(const[w,s]of[[13,'rgba(196,180,140,.35)'],[9,'rgba(214,196,154,.7)'],[5.5,'#DCCBA4']]){g.strokeStyle=s;g.lineWidth=w;g.beginPath();for(let x=-100;x<=90;x+=2)g[x>-100?'lineTo':'moveTo'](x,shore(x)+(w<6?1.5:0));g.stroke()}
 g.fillStyle='#CDBB92';g.beginPath();g.moveTo(-100,40);for(let x=-100;x<=90;x+=2)g.lineTo(x,shore(x)+1);g.lineTo(90,40);g.fill();
 g.lineCap='round';g.lineJoin='round';const path=(w,s,d)=>{g.strokeStyle=s;g.lineWidth=w;g.setLineDash(d||[]);for(const R of ROADS){g.beginPath();R.pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()}g.setLineDash([])};
 path(5.4,'rgba(188,178,140,.55)');path(4.3,'#B9B1A0');path(3.7,'#7D7F88');path(.12,'rgba(240,226,180,.75)',[1.2,1.6]);
 g.fillStyle='#A9A193';g.beginPath();g.arc(8,1.4,5.4,0,TAU);g.fill();g.fillStyle='#BDB4A3';g.beginPath();g.arc(8,1.4,4.9,0,TAU);g.fill();
 for(const h of HOUSES){if(h.far)continue;const q=ROADS[h.r].pts[h.k];g.strokeStyle='#A89E8A';g.lineWidth=1.1;g.beginPath();g.moveTo(h.x,h.z);g.lineTo(q[0]+(h.x-q[0])*.32,q[1]+(h.z-q[1])*.32);g.stroke()}
 for(const[x,z,w,d,ry]of t.shades){g.save();g.translate(x,z);g.rotate(-ry);g.scale(w*.78,d*.78);const q=g.createRadialGradient(0,0,.3,0,0,1);q.addColorStop(0,'rgba(16,18,28,.62)');q.addColorStop(1,'rgba(16,18,28,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
 p.fillStyle='#000';p.fillRect(0,0,W,H);p.scale(k/2,k/2);p.translate(-BOX[0],-BOX[1]);p.globalCompositeOperation='lighter';
 for(const[x,z,r,a]of t.pools){const q=p.createRadialGradient(x,z,0,x,z,r),v=Math.min(1,a*.62);q.addColorStop(0,`rgba(255,255,255,${v})`);q.addColorStop(.35,`rgba(255,255,255,${v*.42})`);q.addColorStop(1,'rgba(255,255,255,0)');p.fillStyle=q;p.fillRect(x-r,z-r,r*2,r*2)}
 return[c,c2]}
const QR='1111111011101011101000111111110000010010101101000001000001101110100110000100010010111011011101011001111001000101110110111010011000110011001011101100000100100001111011010000011111111010101010101010111111100000000000011111110100000000001011101010100100111100010010010100111100110101101100100111001011010111011110100101111101011000010011001010111000100010101111111000110010110000000100100111111110110111100011001111100101010101101001001110101010110010100110111010001011010110010011011000111001011011000010110011101110110001111010011101101100111011000011101111000000000100001101010000101010110101011000101111100110000000011001011100110001000111111110000000110001101010111100000101011110100101000100011011101011011111100011111100010111010001110110000110011100101110101100100110010001110011000001001011010100011010101011111110001101011001111010011';
function tail(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-17,50);g.bezierCurveTo(-10,30,-8,18,-10,8);g.bezierCurveTo(-26,-2,-52,-8,-82,-2);g.bezierCurveTo(-72,-26,-40,-44,0,-20);g.bezierCurveTo(40,-44,72,-26,82,-2);g.bezierCurveTo(52,-8,26,-2,10,8);g.bezierCurveTo(8,18,10,30,17,50);g.bezierCurveTo(6,44,-6,44,-17,50);g.closePath();g.fill();g.restore()}
const SERIF='Newsreader,Georgia,serif',SANS='"Libre Franklin",Arial,sans-serif';
function brand(g,x,y,s){g.font=`600 ${s}px ${SERIF}`;g.textAlign='left';const a=g.measureText('dock').width,b=g.measureText('talk.').width;x-=(a+b)/2;g.fillStyle='#10151F';g.fillText('dock',x,y);g.fillStyle='#D4321F';g.fillText('talk.',x+a,y)}
function cardTex(){const[c,g]=canvas(736,960);g.fillStyle='#FFFDF8';g.fillRect(0,0,736,960);g.strokeStyle='#D4321F';g.lineWidth=7;g.strokeRect(26,26,684,908);brand(g,368,142,98);const u=18,n=29,x0=368-u*n/2,y0=196;g.fillStyle='#10151F';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(QR[y*n+x]==='1')g.fillRect(x0+x*u,y0+y*u,u+.5,u+.5);
 g.fillStyle='#FFFDF8';g.fillRect(x0+11*u,y0+11*u,7*u,7*u);g.fillStyle='#D4321F';tail(g,368,y0+14.3*u,.78);g.fillStyle='#10151F';g.textAlign='center';g.font=`500 66px ${SERIF}`;g.fillText('Here tonight?',368,806);g.font=`600 38px ${SANS}`;g.fillStyle='#D4321F';g.fillText('Scan me',368,870);return c}
function coinTex(){const[c,g]=canvas(1024,1024);g.fillStyle='#000';g.fillRect(0,0,1024,1024);g.translate(512,512);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=46;g.beginPath();g.arc(0,0,484,0,TAU);g.stroke();g.lineWidth=9;g.beginPath();g.arc(0,0,322,0,TAU);g.stroke();
 for(let i=0;i<60;i++){g.beginPath();g.arc(Math.cos(i/60*TAU)*444,Math.sin(i/60*TAU)*444,5,0,TAU);g.fill()}
 tail(g,0,6,3.55);g.lineWidth=11;for(let k=0;k<2;k++){g.beginPath();for(let x=-190;x<=190;x+=6){const y=190+k*34+Math.sin(x*.05+k)*9;g[x>-190?'lineTo':'moveTo'](x*(1-k*.3),y)}g.stroke()}
 const arc=(s,r,a0,flip,size)=>{g.font=`700 ${size}px ${SANS}`;g.textAlign='center';g.textBaseline='middle';const sp=size*.13,w=[...s].map(q=>g.measureText(q).width+sp),t=w.reduce((a,b)=>a+b,0);let a=a0-(flip?-1:1)*t/r/2;[...s].forEach((q,i)=>{a+=(flip?-1:1)*w[i]/r/2;g.save();g.rotate(a);g.translate(0,flip?r:-r);g.fillText(q,0,0);g.restore();a+=(flip?-1:1)*w[i]/r/2})};
 arc('I WAS THERE',382,0,0,72);arc('DOCKTALK',382,0,1,60);const[c2,h]=canvas(512,512);h.imageSmoothingQuality='high';h.drawImage(c,0,0,512,512);return c2}
function signTex(){const SIGN=String(NAME||'docktalk');const[c,g]=canvas(1024,180);g.fillStyle='#10151F';g.fillRect(0,0,1024,180);g.fillStyle='#FFE2AE';g.textAlign='center';let z=104;do{g.font=`500 ${z}px ${SERIF}`;z-=4}while(z>40&&g.measureText(SIGN).width>950);g.fillText(SIGN,512,128);return c}

/* ---------- the evening: state, camera, drawing ---------- */
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const S={step:'hello',since:0,night:.02,nightTo:.02,s:0,walking:false,tap:0,tapped:false,aim:[.5,.10],lock:0,locked:false,coin:{a:0,v:0,on:0},goal:5,n:1,drops:[],lid:0,pulse:0,ring:0};
const FULL=31,CAME=19,R0=25.2;
const duckAt=()=>{const p=ROADS[0].at(S.s),a=ROADS[0].at(S.s-1),b=ROADS[0].at(S.s+3);return{p:[p[0],GY,p[1]],d:norm([b[0]-a[0],0,b[1]-a[1]])}};
const feet=()=>{const p=ROADS[0].at(S.s);return Math.max(0,(Math.hypot(p[0]-KIT[0],p[1]-KIT[1])-7)*500/(R0-7))};
const CARD=[TABLE[0],TY+.92,TABLE[2]-.34],EYE=[10.5,3.75,14.5];
/* where the camera stands: r is how much has to fit in the free part of the screen */
const SHOTS={
 hello:t=>({p:[25+Math.sin(t*.11)*1,2.5,48],t:[17,2.4,24],r:.27,f:46,c:[18,2,20],w:34}),
 walk(t){const D=duckAt(),e=S.dir=S.dir&&!S.cut?norm(vmix(S.dir,D.d,.06)):D.d,c=smooth(R0+4,R0-6,Math.hypot(D.p[0]-KIT[0],D.p[2]-KIT[1]));return{p:add(add(D.p,mul(e,-9.5-c*3)),[0,5.2+c*2.6,0]),t:add(add(D.p,mul(e,6)),[0,1.7,0]),r:.40,f:34,c:add(D.p,mul(e,9)),w:26,hold:1}},
 scan(){const z=S.lock;return{p:EYE,t:aimPoint(),r:mix(.36,.235,z),f:40,c:[10,1,18.5],w:9,hold:1}},
 which:t=>({p:[10.9+Math.sin(t*.2)*.12,3.9,14.3],t:[9.9,2.75,19],r:.34,f:40,c:[10,1,18.5],w:9}),
 token:t=>({p:[10.3,3.7,13.9],t:[10,3.75,17.6],r:.27,f:40,c:[10,1,18.5],w:9}),
 treat:t=>({p:[10+Math.sin(t*.17)*.25,6.9,14.3],t:[10,2.72,19.15],r:.245,f:40,c:[10,1,18.5],w:7})};
function aimPoint(){const d=norm(sub(CARD,EYE)),y=Math.atan2(d[0],d[2])+S.aim[0],p=Math.asin(d[1])+S.aim[1];return add(EYE,[Math.sin(y)*Math.cos(p)*5,Math.sin(p)*5,Math.cos(y)*Math.cos(p)*5])}

let gl,P={},B={},T={},W=0,H=0,Q=1,dirty=3,view={x:0,y:0,m:300,h:300,w:300},cam=null,from=null,camT=1,time=0,lastT=0,slow=[],gapEl=null,rt={};
const wake=()=>{dirty=3};
function program(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const c={};return{p,u:n=>n in c?c[n]:c[n]=gl.getUniformLocation(p,n)}}
function buffer(mesh){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.v),gl.STATIC_DRAW);[[3,0],[3,12],[3,24],[1,36]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o)});const n=mesh.v.length/10;mesh.v=null;return{a,n}}
function quads(list){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(list),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);return{a,n:list.length/5}}
function glowBuf(data,dyn){const a=gl.createVertexArray(),q=gl.createBuffer(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);for(const i of[1,2]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-1)*16);gl.vertexAttribDivisor(i,1)}return{a,b,n:data.length/8}}
function texture(c){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
const land=(x,z)=>mix(-1.6,GY,smooth(0,1,(shore(x)+1.6-z)/6));
function groundMesh(){const m=new Mesh(),a=2,b=1.5;for(let x=BOX[0];x<BOX[0]+BOX[2];x+=a)for(let z=BOX[1];z<34;z+=b){const q=(u,w)=>[u,land(u,w),w],n=(u,w)=>norm([land(u-.5,w)-land(u+.5,w),1,land(u,w-.5)-land(u,w+.5)]);for(const[u,w]of[[x,z],[x,z+b],[x+a,z+b],[x,z],[x+a,z+b],[x+a,z]])m.vert(q(u,w),n(u,w),[1,1,1],0)}return m}
const face=(l,r,b,t,z0,z1)=>[l,b,z0,0,1, r,b,z0,1,1, r,t,z1,1,0, l,b,z0,0,1, r,t,z1,1,0, l,t,z1,0,0];
function build(){
 P={mesh:program(SH.meshV,SH.meshF),ground:program(SH.meshV,SH.groundF),water:program(SH.meshV,SH.waterF),sky:program(SH.skyV,SH.skyF),depth:program(SH.meshV,SH.depthF),glow:program(SH.glowV,SH.glowF),tex:program(SH.texV,SH.texF),metal:program(SH.meshV,SH.metalF),beam:program(SH.beamV,SH.beamF)};
 const t=town();
 B={town:buffer(t.m),props:buffer(t.props),duck:buffer(duckMesh()),cake:buffer(cakeMesh()),stool:buffer(stoolMesh()),coin:buffer(coinMesh()),cloche:buffer(clocheMesh()),ground:buffer(groundMesh())};
 const w=new Mesh();for(const[x,z]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])w.vert([x*600,0,z*600],[0,1,0],[1,1,1],0);B.water=buffer(w);B.sky={a:gl.createVertexArray(),n:3};
 B.glows=glowBuf(new Float32Array(glows));B.dyn=glowBuf(new Float32Array(8*700),1);
 const cb=new Mesh(),y=TY,C=TABLE;cb.quad([C[0]-.62,y,C[2]+.25],[C[0]+.62,y,C[2]+.25],[C[0]+.62,y+1.6,C[2]-.17],[C[0]-.62,y+1.6,C[2]-.17],[.9,.88,.82]);cb.tri([C[0]+.62,y,C[2]-.5],[C[0]+.62,y,C[2]+.25],[C[0]+.62,y+1.6,C[2]-.17],[.5,.48,.45]);cb.tri([C[0]-.62,y,C[2]-.5],[C[0]-.62,y,C[2]+.25],[C[0]-.62,y+1.6,C[2]-.17],[.5,.48,.45]);B.cardBody=buffer(cb);
 B.card=quads(face(C[0]+.62,C[0]-.62,y,y+1.6,C[2]-.5,C[2]-.18));
 const sy=GY+3.98,sh=1.3;B.sign=quads([...face(10+3.7,10-3.7,sy,sy+sh,KIT[1]-5.17,KIT[1]-5.17),...face(10-3.7,10+3.7,sy,sy+sh,KIT[1]+5.17,KIT[1]+5.17)]);
 B.beam=quads([0,-.3,0,0,0, 75,-7,0,1,0, 75,7,0,1,1, 0,-.3,0,0,0, 75,7,0,1,1, 0,.3,0,0,1]);
 const[g1,g2]=groundTex(t);T={alb:texture(g1),pool:texture(g2),card:texture(cardTex()),coin:texture(coinTex()),sign:texture(signTex())};
 const st=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 const sf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,st,0);rt={st,sf};gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function size(){W=innerWidth;H=innerHeight;const q=window.DT_Q||Math.min(2,devicePixelRatio||1)*Q,w=Math.round(W*q),h=Math.round(H*q);if(cv.width===w&&cv.height===h&&rt.rf)return;cv.width=w;cv.height=h;if(rt.rf){gl.deleteTexture(rt.rt);gl.deleteRenderbuffer(rt.rd);gl.deleteFramebuffer(rt.rf)}
 const a=w>>1,b=h>>1;rt.rw=a;rt.rh=b;rt.rt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,rt.rt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,a,b,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 rt.rd=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rt.rd);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,a,b);rt.rf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,rt.rf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,rt.rt,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rt.rd);gl.bindFramebuffer(gl.FRAMEBUFFER,null);wake()}
/* the free part of the screen, between the words and the card */
function frameGap(snap){if(!gapEl)return;const r=gapEl.getBoundingClientRect(),t=clamp(r.top,0,H*.8),b=clamp(r.bottom,t+120,H),l=clamp(r.left,0,W),k=snap?1:.14,x=((l+Math.min(r.right,W))/2/W)*2-1,y=1-((t+b)/2/H)*2,m=Math.max(110,Math.min(b-t,r.width));view.x=mix(view.x,x,k);view.y=mix(view.y,y,k);view.m=mix(view.m,m,k);view.h=mix(view.h,Math.max(110,b-t),k);view.w=mix(view.w,r.width,k);if(Math.abs(view.m-m)>.6||Math.abs(view.y-y)>.003||Math.abs(view.x-x)>.003)wake()}
function fly(step){from=cam&&!calm.matches?{...cam}:null;camT=from?0:1;S.step=step;S.since=time;S.cut=true;wake()}
function shot(dt){const g=SHOTS[S.step](calm.matches?0:time);S.cut=false;if(camT<1){camT=Math.min(1,camT+dt/1.7);const e=camT<.5?4*camT**3:1-(-2*camT+2)**3/2,d=len(sub(g.p,from.p)),up=d>9?Math.sin(e*Math.PI)*Math.min(26,d*.28):0;
  g.p=add(vmix(from.p,g.p,e),[0,up,0]);g.t=vmix(from.t,g.t,e);g.r=mix(from.r,g.r,e);g.rx=mix(from.rx||from.r,g.rx||g.r,e);g.f=mix(from.f,g.f,e)+up*2;if(e<.5&&d>30){g.c=from.c;g.w=from.w}wake()}cam=g;return g}
const spring=t=>t<=0?0:1-Math.exp(-6*t)*Math.cos(9*t);
function draw(dt){
 const k=calm.matches?1:1-Math.exp(-dt*2.4);S.night=mix(S.night,S.nightTo,k);S.tap=mix(S.tap,S.tapped?1:0,k);if(Math.abs(S.night-S.nightTo)>.003)wake();
 frameGap(calm.matches);const c=shot(dt),N=S.night,st=S.step,age=time-S.since,asp=W/H,tan=Math.min(1.5,Math.max(c.r*H/view.h,(c.rx||c.r)*H/view.w)),vw=M4.view(c.p,c.t),pr=M4.persp(tan,asp,view.x,view.y,.3,700),VP=M4.mul(pr,vw.m);
 const sun=norm([-.92,.075,-.40]),moon=norm([.30,.30,.92]),keyD=norm([-.80,.42,-.24]),keyN=norm([.30,.72,.62]),q=smooth(.25,.7,N),key=norm(vmix(keyD,keyN,q)),kc=vmix(vmix([1.75,.82,.38],[.30,.22,.28],smooth(0,.45,N)),[.17,.23,.42],smooth(.45,.9,N));
 /* who is where */
 const objs=[],met=[],dyn=[],spark=(x,y,z,s,r,g,b)=>{if(dyn.length<5500)dyn.push(x,y,z,s,r,g,b,-1)};let lantern=[0,-50,0],rip=0,D=null;
 const mid=camT<.5&&from,showStep=st;
 const duck=(p,ry,rz,sc,rx)=>{const M=M4.of(M4.t(...p),M4.ry(ry),M4.rz(rz||0),M4.rx(rx||0),M4.s(sc||1));objs.push([B.duck,M]);return M};
 const live=calm.matches?0:time;
 if(st==='hello'){const y=-.42+Math.sin(live*1.5)*.05,p=[20.9,y,39],ry=Math.atan2(.85,.30)+Math.sin(live*.5)*.12;duck(p,ry,Math.sin(live*1.2)*.045);rip=1;D=[p[0],0,p[2]];lantern=[p[0],2.6,p[2]-.4]}
 if(st==='walk'){const d=duckAt(),w=S.walkA=mix(S.walkA||0,S.walking?1:0,.15),ph=S.s*2.3;duck([d.p[0],GY+Math.abs(Math.sin(ph))*.13*w,d.p[2]],Math.atan2(d.d[0],d.d[2]),Math.sin(ph)*.13*w,1.25);lantern=add(d.p,[0,3.0,0])}
 if(S.tap>.02&&st==='walk'){const f=S.tap;spark(lantern[0],lantern[1]+.35+Math.sin(live*2)*.06,lantern[2],1.35*f,1*f,.17*f,.10*f)}
 const table=['scan','which','token'].includes(st);
 objs.push([B.cardBody,M4.id(),st==='treat']);if(st!=='treat')objs.push([B.props,M4.id()]);
 if(st!=='treat'){const f=.92+.08*Math.sin(live*9)*Math.sin(live*5.3);spark(TABLE[0]+1.02,TY+.42,TABLE[2]+.42,.95*f,.95*f,.5*f,.16*f)}
 // the duckling keeps you company, on the stool beside the card; it hops when the coin comes, and when somebody gives it a good spin
 if(table||st==='treat'){const h=clamp((time-(S.hop||-9))/.62,0,1),up=calm.matches||h>=1?0:Math.sin(h*Math.PI)*(st==='treat'?.34:.42),T=st==='treat',x=T?10.1:7.75,z=T?21.75:20.7,y=DECK+(T?.62:.95)+up,ry=T?Math.PI:Math.atan2(2.6,-6.2);if(up>0)wake();
  objs.push([B.stool,M4.t(x,DECK+(T?.62:.95),z)]);duck([x,y,z],ry+Math.sin(live*.8)*.07,Math.sin(live*1.7)*.025+(S.nod?Math.sin(live*9)*.05:0),T?1.05:.92,T?S.lid*.16+Math.max(0,Math.sin(live*2.2))*.07*S.lid:0)}
 if(st==='token'){const g=S.coin,t0=age-.55,e=calm.matches?1:clamp(spring(t0),0,1.2);if(t0<1.6)wake();if(!g.hold&&!calm.matches){g.a+=(g.v+.55)*dt;g.v*=Math.exp(-dt*1.1)}const p=[10,mix(TY+.4,3.75,Math.min(1,e))+Math.sin(live*1.3)*.03,mix(18.6,17.6,Math.min(1,e))];if(t0>.1&&!S.greet){S.greet=1;S.hop=time}if(Math.abs(g.v)>11&&time-(S.hop||-9)>1.1)S.hop=time;
  if(e>.01)met.push([B.coin,M4.of(M4.t(...p),M4.ry(Math.PI+g.a),M4.rx(-.06),M4.s(.66*Math.max(.01,e))),1,0]);
  if(!calm.matches)for(let i=0;i<26;i++){const a=i*2.4,t=clamp(t0*.9-i*.006,0,1.4)/1.4,rr=(1-(1-t)**3)*(1.2+(i%5)*.28),f=(1-t)*1.0;if(t>0&&f>0)spark(p[0]+Math.cos(a)*rr,p[1]+Math.sin(a)*rr-t*t*.5,p[2]+.25,.13+f*.12,f,.66*f,.26*f)}}
 if(st==='treat'){const full=S.open;S.lid=calm.matches?+full:mix(S.lid,+full,1-Math.exp(-dt*3.2));if(Math.abs(S.lid-full)>.004)wake();const y=TY+S.lid*.62,cz=TABLE[2];met.push([B.cloche,S.prize?M4.of(M4.t(10-S.lid*2.05,y+S.lid*.75,cz+S.lid*.5),M4.rz(S.lid*1.05),M4.s(.76)):M4.of(M4.t(10-S.lid*1.25,y,cz+S.lid*.35),M4.rz(S.lid*.55),M4.s(.76)),0,0]);
  for(let i=0;i<S.goal;i++){const a=i/S.goal*TAU,R=1.13,x=10+Math.sin(a)*R,z=cz-Math.cos(a)*R,sc=Math.min(.235,2.7/Math.max(S.goal,8));met.push([B.coin,M4.of(M4.t(x,TY-.012,z),M4.rx(-Math.PI/2),M4.s(sc,sc,sc*.3)),1,.86]);
   if(i<S.n){const t=calm.matches?1:clamp((time-(S.drops[i]||0))/.75,0,1),b=t<.7?(t/.7)**2:1-Math.sin((t-.7)/.3*Math.PI)*.07;if(t<1)wake();met.push([B.coin,M4.of(M4.t(x,TY+.035+(1-b)*(S.prize?.9:2.3),z),M4.ry((1-t)*7),M4.rx(-Math.PI/2+(1-t)*5),M4.rz(Math.PI+0),M4.s(sc)),1,0])}}
  if(S.prize){const l=clamp(S.lid,0,1),q=calm.matches?0:live*1.5*l;met.push([B.coin,M4.of(M4.t(10,TY+mix(.33,1.02,l),cz-.04),M4.ry(Math.PI+q),M4.s(mix(.3,.56,l))),1,0]);if(l>.02)wake()}else objs.push([B.cake,M4.of(M4.t(10,TY,cz-.04),M4.s(mix(.74,1.16,clamp(S.lid,0,1))))]);
  if(S.lid>.05){for(let i=0;i<20;i++){const h=(live*.25+i*.137)%1,a=i*2.4+live*.3;spark(10+Math.cos(a)*(.52+h*.35),TY+.1+h*1.2,cz+Math.sin(a)*(.45+h*.3),.09,(1-h)*S.lid*.9,(1-h)*S.lid*.6,(1-h)*S.lid*.25)}}}
 /* shared numbers */
 const sr=c.w,sv=M4.view(add(c.c,mul(key,sr*1.9)),c.c),SM=M4.mul(M4.ortho(sr,.5,sr*4.2),sv.m);
 const Ls=[[10,6.6,18,17],[...lantern,9],[TABLE[0]+.95,TY+.75,TABLE[2]-.1,5.5],[-58.6,4.2,-24.2,10]],hn=smooth(.0,.5,N)*.75+.25,Lc=[mul([1.35,.74,.32],hn*(st==='treat'?1.25:1)),mul([1.3,.40,.24],S.tap*.55),st==='treat'?[.35,.25,.15]:[1.1,.55,.2],mul([1.0,.58,.26],hn)];
 const ring=st==='walk'?smooth(1500,620,feet())*.8+.0:0;S.ring=calm.matches?ring:mix(S.ring,ring,.08);if(S.pulse>0){S.pulse+=dt*.75;if(S.pulse>=2)S.pulse=0;wake()}
 const common=(p,vp,clip)=>{gl.useProgram(p.p);gl.uniformMatrix4fv(p.u('uVP'),false,vp);gl.uniform1f(p.u('uN'),N);gl.uniform1f(p.u('uT'),live);gl.uniform3fv(p.u('uSun'),sun);gl.uniform3fv(p.u('uMoon'),moon);gl.uniform3fv(p.u('uCam'),c.p);gl.uniform3fv(p.u('uKey'),key);gl.uniform3fv(p.u('uKeyC'),kc);gl.uniform4fv(p.u('uL[0]'),Ls.flat());gl.uniform3fv(p.u('uLC[0]'),Lc.flat());gl.uniform1f(p.u('uFog'),c.f);gl.uniform1f(p.u('uClip'),clip);gl.uniform1f(p.u('uMist'),smooth(25,70,c.p[1]));gl.uniformMatrix4fv(p.u('uSM'),false,SM);gl.uniform1i(p.u('uShadow'),0);gl.uniform4f(p.u('uRing'),KIT[0],KIT[1],R0,0);gl.uniform1f(p.u('uRingA'),S.ring);gl.uniform1f(p.u('uPulse'),S.pulse>0?S.pulse%1+.001:0);gl.uniform4f(p.u('uRip'),D?D[0]:0,0,0,0);if(D)gl.uniform4f(p.u('uRip'),D[0],D[2],0,rip);return p};
 const mesh=(p,b,M)=>{gl.uniformMatrix4fv(p.u('uM'),false,M);gl.bindVertexArray(b.a);gl.drawArrays(gl.TRIANGLES,0,b.n)},I=M4.id();
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,rt.sf);gl.viewport(0,0,2048,2048);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P.depth.p);gl.uniformMatrix4fv(P.depth.u('uVP'),false,SM);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);mesh(P.depth,B.town,I);for(const[b,M,h]of objs)if(!h)mesh(P.depth,b,M);for(const[b,M,,g]of met)if(!g)mesh(P.depth,b,M);gl.disable(gl.POLYGON_OFFSET_FILL);
 gl.bindTexture(gl.TEXTURE_2D,rt.st);
 dyn.length=Math.min(dyn.length,5600);if(dyn.length){gl.bindBuffer(gl.ARRAY_BUFFER,B.dyn.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(dyn))}
 const world=(vp,flip)=>{const clip=flip<0?1:0;gl.clear(gl.DEPTH_BUFFER_BIT);
  let p=common(P.sky,vp,clip);gl.disable(gl.DEPTH_TEST);gl.uniform3fv(p.u('uR'),vw.r);gl.uniform3fv(p.u('uU'),vw.u);gl.uniform3fv(p.u('uF'),vw.f);gl.uniform4f(p.u('uPr'),pr[0],pr[5],view.x,view.y);gl.uniform1f(p.u('uFlip'),flip);gl.bindVertexArray(B.sky.a);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
  p=common(P.ground,vp,clip);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T.alb);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,T.pool);gl.uniform1i(p.u('uAlb'),1);gl.uniform1i(p.u('uPool'),2);gl.uniform4f(p.u('uBox'),...BOX);mesh(p,B.ground,I);
  p=common(P.mesh,vp,clip);mesh(p,B.town,I);for(const[b,M,h]of objs)if(!h)mesh(p,b,M);
  p=common(P.tex,vp,0);gl.activeTexture(gl.TEXTURE1);gl.uniform1i(p.u('uTex'),1);gl.uniform4f(p.u('uTint'),1.15,1.05,.95,mix(.35,.8,N));gl.uniform3f(p.u('uNor'),0,0,-1);gl.bindTexture(gl.TEXTURE_2D,T.sign);mesh(p,B.sign,I);
  if(flip>0){if(st!=='treat'){gl.uniform4f(p.u('uTint'),.78,.74,.66,table?.72:.4);gl.uniform3f(p.u('uNor'),0,.2,-.98);gl.bindTexture(gl.TEXTURE_2D,T.card);mesh(p,B.card,I)}
   if(met.length){p=common(P.metal,vp,0);gl.uniform1i(p.u('uHgt'),1);gl.bindTexture(gl.TEXTURE_2D,T.coin);for(const[b,M,cn,g]of met){gl.uniform1f(p.u('uCoin'),cn);gl.uniform1f(p.u('uGhost'),g);mesh(p,b,M)}}}};
 const lights=(vp,flip)=>{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);const p=P.glow;gl.useProgram(p.p);gl.uniformMatrix4fv(p.u('uVP'),false,vp);gl.uniform2f(p.u('uPP'),pr[0],pr[5]);gl.uniform1f(p.u('uN'),N);gl.uniform1f(p.u('uFogA'),c.f);gl.uniform1f(p.u('uDim'),1);gl.uniform3fv(p.u('uCam'),c.p);gl.bindVertexArray(B.glows.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,B.glows.n);if(dyn.length){gl.bindVertexArray(B.dyn.a);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,dyn.length/8)}
  if(flip>0&&N>.25){const b=P.beam;gl.useProgram(b.p);gl.uniformMatrix4fv(b.u('uVP'),false,vp);const f=smooth(.25,.7,N)*.30;gl.uniform3f(b.u('uCo'),f,f*.80,f*.46);for(const o of[0,Math.PI])mesh(b,B.beam,M4.of(M4.t(...LIGHT),M4.ry(live*.35+o+.6)))}gl.depthMask(true);gl.disable(gl.BLEND)};
 const low=c.p[1]<30;if(low){const VR=M4.mul(VP,M4.s(1,-1,1));gl.bindFramebuffer(gl.FRAMEBUFFER,rt.rf);gl.viewport(0,0,rt.rw,rt.rh);world(VR,-1);lights(VR,-1)}
 else{gl.bindFramebuffer(gl.FRAMEBUFFER,rt.rf);gl.viewport(0,0,rt.rw,rt.rh);const s=mix(.30,.10,N);gl.clearColor(s*.45,s*.62,s*1.25,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);world(VP,1);const p=common(P.water,VP,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rt.rt);gl.uniform1i(p.u('uRefl'),1);gl.uniform2f(p.u('uRes'),cv.width,cv.height);mesh(p,B.water,I);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);lights(VP,1);}
let gone=false,onTick=null;
function loop(now){if(gone)return;requestAnimationFrame(loop);const raw=(now-lastT)/1000;lastT=now;const dt=clamp(raw,0,.05);if(document.hidden||S.rest)return;time+=dt;
 if(S.step==='walk'&&S.walking){S.s=Math.min(S.goS,S.s+dt*7);if(S.s>=S.goS)S.walking=false;wake()}
 if(calm.matches&&dirty<=0)return;dirty--;
 if(raw<.4){slow.push(raw);if(slow.length>45){const a=slow.sort((x,y)=>x-y)[22];slow=[];if(!S.steady&&!calm.matches){/* fewer pixels only as long as that really helps: a phone saving power draws 30 a second either way */if(S.was&&a>S.was*.92){Q=S.wasQ;S.steady=true;size()}else if(a>.024&&Q>.5){S.was=a;S.wasQ=Q;Q*=.8;size()}else S.was=0}}}
 draw(dt)}
const NIGHT={hello:.55,walk:.5,which:.82,scan:.82,token:.84,treat:.88},seen=()=>{size();wake()};
const lost=e=>{e.preventDefault();gone=true;cv.dispatchEvent(new Event('dark'))};
gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
try{build();size()}catch(e){console.error(e);return null}
cv.addEventListener('webglcontextlost',lost);addEventListener('resize',seen);addEventListener('scroll',wake,{passive:true});S.night=.5;requestAnimationFrame(t=>{lastT=t;loop(t)});
return{S,wake,
 at(step,gap,o={}){gapEl=gap;for(const k in o)if(o[k]!==undefined)S[k]=o[k];S.nightTo=NIGHT[step];S.dir=null;S.greet=0;if(step==='token'){S.coin={a:-2.6,v:9,on:1}}
  if(step==='treat'){S.drops=[];for(let i=0;i<S.goal;i++)S.drops[i]=i<S.n-1?-9:time+.9}
  if(step==='walk'){const R=ROADS[0];S.goS=R.len*(1-clamp(S.far,0,1)*.86)-9;S.s=Math.max(0,S.goS-16);S.walking=!calm.matches;if(calm.matches)S.s=S.goS}
  if(S.step!==step||!cam){fly(step);if(!S.shown){S.shown=1;camT=1;from=null;frameGap(true)}}wake()},
 lift(){S.open=true;S.hop=time+.35;wake()},hop(){S.hop=time;wake()},
 spin(el){let p=null,l=0;el.addEventListener('pointerdown',e=>{p=e.clientX;l=time;S.coin.hold=true;try{el.setPointerCapture(e.pointerId)}catch(_){}});el.addEventListener('pointermove',e=>{if(p===null)return;const d=(e.clientX-p)*.016;S.coin.a+=d;S.coin.v=clamp(mix(S.coin.v,d/Math.max(.008,time-l),.5),-16,16);p=e.clientX;l=time;wake()});for(const t of['pointerup','pointercancel'])el.addEventListener(t,()=>{p=null;S.coin.hold=false})},
 rest(on){S.rest=on;wake()},
 end(){gone=true;removeEventListener('resize',seen);removeEventListener('scroll',wake);cv.removeEventListener('webglcontextlost',lost);const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}}};
