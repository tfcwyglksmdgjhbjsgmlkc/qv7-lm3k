import * as THREE from "three";
// ---- SDF helpers + surface nets mesher: gives the giant smooth sculpted skin instead of glued-together balls
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smin=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return b+(a-b)*h-k*h*(1-h);};
const smax=(a,b,k)=>-smin(-a,-b,k);
const ell=(x,y,z,c,r)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2];const k=Math.hypot(a,b,d),k1=Math.hypot(a/r[0],b/r[1],d/r[2]);return k1<1e-6?-Math.min(...r):k*(k-1)/k1;};
const cap=(x,y,z,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];const h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h);};
const hsh=(i,j,k)=>{let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(k,2147483647);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
export const noise3=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 const l=(a,b,t)=>a+(b-a)*t;return l(l(l(hsh(i,j,k),hsh(i+1,j,k),u),l(hsh(i,j+1,k),hsh(i+1,j+1,k),u),v),l(l(hsh(i,j,k+1),hsh(i+1,j,k+1),u),l(hsh(i,j+1,k+1),hsh(i+1,j+1,k+1),u),v),w);};
function mesh(f,lo,hi,step){
  const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/step)+1),[nx,ny,nz]=n,D=new Float32Array(nx*ny*nz);
  for(let k=0,q=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)D[q++]=f(lo[0]+i*step,lo[1]+j*step,lo[2]+k*step);
  const id=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],at=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let c=0,x=0,y=0,z=0;const g=(a,b,d)=>D[at(i+a,j+b,k+d)];
    for(const[a,b]of EDG){const da=g(...a),db=g(...b);if((da<0)!==(db<0)){const t=da/(da-db);x+=a[0]+(b[0]-a[0])*t;y+=a[1]+(b[1]-a[1])*t;z+=a[2]+(b[2]-a[2])*t;c++;}}
    if(c){id[at(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+x/c)*step,lo[1]+(j+y/c)*step,lo[2]+(k+z/c)*step);}
  }
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
    const d=D[at(i,j,k)];
    const q=(o,a,b,c,e)=>{if((d<0)===(o<0))return;if(d<0)idx.push(a,b,c,a,c,e);else idx.push(a,c,b,a,e,c);};
    q(D[at(i+1,j,k)],id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)]);
    q(D[at(i,j+1,k)],id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)]);
    q(D[at(i,j,k+1)],id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)]);
  }
  const g=new THREE.BufferGeometry(),P=new Float32Array(pos),N=new Float32Array(P.length),e=step*.6;
  for(let i=0;i<P.length;i+=3){const[x,y,z]=[P[i],P[i+1],P[i+2]];const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l;}
  // cavity colour: compare the field a little way out along the normal
  const C=new Float32Array(P.length);
  for(let i=0;i<P.length;i+=3){let o=0;for(const r of[1,2.4]){o+=clamp(f(P[i]+N[i]*r,P[i+1]+N[i+1]*r,P[i+2]+N[i+2]*r)/r);}const c=.34+.66*Math.pow(o/2,1.3);C[i]=c;C[i+1]=c*(.93+.07*c);C[i+2]=c*(.9+.1*c);}
  g.setAttribute("position",new THREE.BufferAttribute(P,3));g.setAttribute("normal",new THREE.BufferAttribute(N,3));g.setAttribute("color",new THREE.BufferAttribute(C,3));g.setIndex(idx);return g;
}
const c8=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
const EDG=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]].map(([a,b])=>[c8[a],c8[b]]);

// object-space mottling so skin and cloth are not flat colour; frequencies kept low enough not to shimmer
export const mottled=(o,amt=.35,freq=.45,warm="0.55,0.42,0.30")=>{const m=new THREE.MeshStandardMaterial(o);
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>","#include <begin_vertex>\nvO=position;");
   s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
   varying vec3 vO;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
   .replace("#include <color_fragment>",`#include <color_fragment>
   {float a=n3(vO*${freq.toFixed(3)}),b=n3(vO*${(freq*2.7).toFixed(3)}),c=n3(vO*${(freq*.35).toFixed(3)});float m=a*.5+b*.28+c*.22;diffuseColor.rgb*=mix(1.-${amt.toFixed(3)},1.+${(amt*.55).toFixed(3)},m);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(${warm})*1.6,smoothstep(.55,.85,c)*.6);}`);};
  m.customProgramCacheKey=()=>"mot"+amt+freq+warm;return m;};

const SKIN=()=>mottled({color:"#a9a892",roughness:.78,vertexColors:true},.34,.5,"0.52,0.60,0.44");
// ---- head
function headSDF(x,y,z){
  const ax=Math.abs(x);
  let d=ell(x,y,z,[0,6,-.5],[8.6,10.5,9.4]);
  d=smin(d,ell(x,y,z,[0,-5.5,2.4],[6.3,9,6.3]),4);
  d=smin(d,ell(x,y,z,[0,-13,5.2],[3.2,2.8,3]),3);
  d=smin(d,ell(ax,y,z,[5.6,-1.6,5.6],[2.7,2,2.8]),2.2);
  d=smin(d,cap(ax,y,z,[0,6.2,8.6],[6.6,4.8,6.2],1.5,1.7),1.8);
  d=smax(d,-ell(ax,y,z,[3.9,2.3,9.3],[3.2,2.9,3.6]),1.1);
  d=smin(d,cap(ax,y,z,[1.9,-.9,8.6],[6,.1,6.9],.55,.5),.9);
  d=smin(d,cap(x,y,z,[0,5,8.6],[0,-2.2,13.4],1.25,2.0),1.5);
  d=smin(d,ell(x,y,z,[0,-3.1,13.9],[2.5,2.3,2.5]),1.2);
  d=smin(d,ell(ax,y,z,[2,-3.3,12.2],[1.3,1.2,1.5]),.8);
  d=smax(d,-ell(ax,y,z,[1.5,-4.7,12.9],[.6,.9,.9]),.4);
  let e=ell(ax,y,z,[9.6,1,-1.4],[1.5,5.2,3.3]);e=smax(e,-ell(ax,y,z,[10.9,1,-.6],[1.1,3.7,2.1]),.7);d=smin(d,e,1.2);
  const my=-7.9+.035*x*x;
  d=smin(d,cap(ax,y,z,[0,-6.6,8.8],[4.6,-5.9,6.9],.7,.35),.9);      // lips
  d=smin(d,cap(ax,y,z,[0,-9.3,8.6],[4.4,-8.3,6.9],.8,.35),.9);
  d=smax(d,-ell(x,y,z,[0,my,8.4],[5.1,.62,4.2]),.35);                 // mouth slot
  d=smin(d,cap(x,y,z,[0,-7,-3],[0,-24,-7],4.3,4.8),3);                 // neck
  const wr=Math.sin(y*2.1+Math.sin(x*.5)*1.2)*.16*clamp((y-7)/3)*clamp((z-2)/4);
  d+=wr+(noise3(x*.33+9,y*.33,z*.33)-.5)*.75+(noise3(x*.95,y*.95+4,z*.95)-.5)*.28;
  return d;
}
function eyeTex(){const c=document.createElement("canvas");c.width=1024;c.height=512;const g=c.getContext("2d");g.fillStyle="#e6dcb8";g.fillRect(0,0,1024,512);
  const r=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(77);
  for(let i=0;i<70;i++){const a=r()*6.283;let x=256+Math.cos(a)*175,y=256+Math.sin(a)*175;g.strokeStyle=`rgba(150,50,30,${.15+r()*.3})`;g.lineWidth=1+r()*1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x-=Math.cos(a+(r()-.5)*1.6)*15;y-=Math.sin(a+(r()-.5)*1.6)*15;g.lineTo(x,y);}g.stroke();}
  const ir=g.createRadialGradient(256,256,14,256,256,72);ir.addColorStop(0,"#3a1c06");ir.addColorStop(.45,"#c9761a");ir.addColorStop(.8,"#8a4a10");ir.addColorStop(1,"#2c1606");g.fillStyle=ir;g.beginPath();g.arc(256,256,72,0,7);g.fill();
  for(let i=0;i<60;i++){const a=i/60*6.283;g.strokeStyle=i%2?"rgba(255,200,90,.35)":"rgba(40,15,0,.35)";g.lineWidth=2;g.beginPath();g.moveTo(256+Math.cos(a)*32,256+Math.sin(a)*32);g.lineTo(256+Math.cos(a)*68,256+Math.sin(a)*68);g.stroke();}
  g.fillStyle="#050302";g.beginPath();g.arc(256,256,31,0,7);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function rope(pts,r,mat,seg=14){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg,r,5),mat);m.castShadow=true;return m;}

// ---- hand (palm = +Z, fingers = -Y, thumb = +X), skinned
const FING=[];
for(const[i,[bx,by,l]]of[[-4.1,-10.6,.84],[-1.45,-11.5,1],[1.35,-11.6,1.06],[4.1,-10.8,.95]].entries()){const a=[bx,by,0],s=[5.4*l,4.3*l,3.4*l],sp=(bx)*.03;let p=a;const J=[a];for(const q of s){p=[p[0]+sp*q,p[1]-q,p[2]];J.push(p);}FING.push({J,r:[1.35,1.18,1.0,.72],i});}
FING.push({J:[[3.6,-3.6,.9],[7.4,-6.6,2.2],[9.9,-10.2,3],[11.1,-13.6,3.4]],r:[1.9,1.5,1.25,.85],i:4});
function handSDF(x,y,z){
  const qx=Math.abs(x+.0)-3.4,qy=Math.abs(y+6.3)-3.6,qz=Math.abs(z)-.25;
  let d=Math.hypot(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-1.75;
  d=smin(d,cap(x,y,z,[0,-3,0],[0,5,0],2.5,2.3),2.2);
  d=smin(d,ell(x,y,z,[3.6,-4.6,1.3],[2,3,1.5]),1);
  d=smax(d,-ell(x,y,z,[-.3,-6.6,3.2],[2.4,3,1.5]),1.2);
  for(const{J,r,i}of FING){let f=1e9;for(let k=0;k<3;k++)f=smin(f,cap(x,y,z,J[k],J[k+1],r[k]*(k?.98:1),r[k+1]*.94),.25);
    for(let k=1;k<3;k++)f=smin(f,ell(x,y,z,[J[k][0],J[k][1],J[k][2]-.18],[r[k]*1.1,r[k]*.95,r[k]*1.08]),.4);
    d=smin(d,f,i==4?1.3:.4);}
  for(let i=0;i<4;i++){const b=FING[i].J[0];d=smin(d,cap(x,y,z,[b[0]*.6,-3,-1.5],[b[0],b[1]+1,-1.25],.3,.5),.7);}
  const kn=Math.sin(y*3.4+Math.sin(x*1.3)*.8)*.05*clamp((-y-10)/3);return d+kn+(noise3(x*.6,y*.6+3,z*.6)-.5)*.4+(noise3(x*1.5+5,y*1.1,z*1.5)-.5)*.2;
}
let HG=null;
export function makeHand(mirror){
  if(!HG){HG=mesh(handSDF,[-9,-29,-5],[14,7.5,8],.36);
    const P=HG.attributes.position,n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);
    const segs=[[0,[0,5,0],[0,-7.5,0],3.4]];FING.forEach((f,i)=>{for(let k=0;k<3;k++)segs.push([1+i*3+k,f.J[k],f.J[k+1],f.r[k]]);});
    for(let v=0;v<n;v++){const x=P.getX(v),y=P.getY(v),z=P.getZ(v);
      let ds=segs.map(([b,a,c,r])=>[b,Math.max(0,cap(x,y,z,a,c,r,r*.9))]);
      const best=ds.slice().sort((a,b)=>a[1]-b[1])[0][0],bf=best?Math.floor((best-1)/3):-1;
      ds=ds.map(([b,d])=>[b,b==0||bf<0||Math.floor((b-1)/3)==bf?Math.exp(-d*3.4):0]).sort((a,b)=>b[1]-a[1]).slice(0,4);
      const s=ds.reduce((a,b)=>a+b[1],0);ds.forEach(([b,w],q)=>{si[v*4+q]=b;sw[v*4+q]=w/s;});}
    HG.setAttribute("skinIndex",new THREE.Uint16BufferAttribute(si,4));HG.setAttribute("skinWeight",new THREE.Float32BufferAttribute(sw,4));}
  const root=new THREE.Bone(),bones=[root];
  FING.forEach(f=>{let par=root,pp=[0,0,0];for(let k=0;k<3;k++){const b=new THREE.Bone();b.position.set(f.J[k][0]-pp[0],f.J[k][1]-pp[1],f.J[k][2]-pp[2]);pp=f.J[k];par.add(b);bones.push(b);par=b;}});
  const nail=mottled({color:"#4a4232",roughness:.5},.3,1.5);
  FING.forEach((f,i)=>{const b=bones[1+i*3+2],a=f.J[2],e=f.J[3],m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),nail);m.scale.set(.68,1.5,.3);m.position.set((e[0]-a[0])*.95,(e[1]-a[1])*.95,(e[2]-a[2])*.95-(i==4?.5:.72));if(i==4)m.rotation.z=.35;m.castShadow=true;b.add(m);});
  const sk=new THREE.SkinnedMesh(HG,SKIN());sk.add(root);sk.bind(new THREE.Skeleton(bones));sk.castShadow=sk.receiveShadow=true;sk.frustumCulled=false;
  const g=new THREE.Group();g.add(sk);if(mirror)sk.scale.x=-1;
  g.curl=(c,spread=0,th=c)=>{for(let i=0;i<4;i++){const w=1+.06*Math.sin(i*2.3);bones[1+i*3].rotation.set(-c*.95*w,0,(i-1.5)*spread*.14);bones[2+i*3].rotation.x=-c*1.15*w;bones[3+i*3].rotation.x=-c*.8*w;}
    bones[13].rotation.set(-th*.35,-th*.75,-th*.2);bones[14].rotation.set(-th*.35,-th*.3,-th*.25);bones[15].rotation.set(-th*.3,0,-th*.2);};
  g.curl(0);return g;
}
// ---- tube whose rings are rewritten every frame (sleeves, legs, coat): bends smoothly, never overlaps at a joint
class Tube{constructor(rings,seg,mat,rad){this.R=rings;this.S=seg;this.rad=rad;const g=new THREE.BufferGeometry(),n=rings*(seg+1);this.p=new Float32Array(n*3);g.setAttribute("position",new THREE.BufferAttribute(this.p,3));
  const c=new Float32Array(n*3),o=new Float32Array(n*3),ix=[];for(let i=0;i<rings;i++)for(let j=0;j<=seg;j++){const q=i*(seg+1)+j,u=i/(rings-1),a=j/seg*6.28318,f=rad(u,a),f2=rad(u,a+.12),sh=clamp(.78+(f-rad(u,a+.5))*.05+.22*Math.sin(u*9+a*3),.5,1.1);c[q*3]=c[q*3+1]=c[q*3+2]=sh;if(i<rings-1&&j<seg)ix.push(q,q+1,q+seg+1,q+1,q+seg+2,q+seg+1);}
  g.setAttribute("color",new THREE.BufferAttribute(c,3));g.setIndex(ix);this.g=g;this.m=new THREE.Mesh(g,mat);this.m.castShadow=this.m.receiveShadow=true;this.m.frustumCulled=false;}
 set(curve,ref,zs=1){const P=V(),T=V(),B=V(),N=V();let k=0;for(let i=0;i<this.R;i++){const u=i/(this.R-1);curve(u,P,T);B.crossVectors(T,ref).normalize();N.crossVectors(B,T).normalize();
   for(let j=0;j<=this.S;j++){const a=j/this.S*6.28318,r=this.rad(u,a),c=Math.cos(a)*r,s=Math.sin(a)*r*zs;this.p[k++]=P.x+B.x*c+N.x*s;this.p[k++]=P.y+B.y*c+N.y*s;this.p[k++]=P.z+B.z*c+N.z*s;}}
   this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();const n=this.g.attributes.normal;for(let i=0;i<this.R;i++){const a=i*(this.S+1),b=a+this.S,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l);}}}

const PM=new THREE.Matrix4(),UPY=new THREE.Vector3(0,1,0);
export class Giant{
  constructor(){
    const R=this.root=new THREE.Group();this.hip=V(0,74,-86);
    const coat=mottled({color:"#6a4436",roughness:.95,vertexColors:true,side:THREE.DoubleSide},.5,.28,"0.40,0.44,0.40"),pants=mottled({color:"#4b4a44",roughness:.95,vertexColors:true},.45,.3),skin=SKIN();
    this.coat=new Tube(64,72,coat,(u,a)=>{ // u 0 = hem, 1 = collar
      const prof=u<.45?17.5-5*u/.45:u<.86?12.5+5.6*Math.sin((u-.45)/.41*1.6):18.1*(1-Math.pow((u-.86)/.14,2)*.70);
      const fold=Math.sin(a*9+Math.sin(u*5)*.8)*1.25*Math.pow(1-u,1.1)+Math.sin(a*17+u*6)*.35*(1-u);return prof+fold+(u<.02?-.6:0);});
    const arm=(u,a)=>{const f=u<.86,g=Math.min(1,.3+u*9);return f?g*(6.3-1.3*u+Math.sin(u*46+Math.sin(a*2)*1.2)*.32*(0.4+u)+Math.sin(a*3+u*7)*.25+(u>.8?.9*(u-.8)/.06:0)):Math.max(2.35,6-((u-.86)/.01)*3.4);};
    this.arm=[new Tube(76,22,coat,arm),new Tube(76,22,coat,arm)];
    const leg=(u,a)=>8.2-2.6*u+Math.sin(u*40+a)*.3+Math.sin(a*4+u*9)*.3;this.leg=[new Tube(30,18,pants,leg),new Tube(30,18,pants,leg)];
    R.add(this.coat.m,this.arm[0].m,this.arm[1].m,this.leg[0].m,this.leg[1].m);
    for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mottled({color:"#3a2a22",roughness:.8},.4,2));b.scale.set(8.5,5.5,15);b.position.set(s*11,2.5,-80);b.castShadow=true;R.add(b);}
    this.hand=[makeHand(false),makeHand(true)];R.add(...this.hand);   // 0 = the giant's right (screen left), 1 = left
    // pockets and patches travel with the coat's front
    this.patch=[];const pm=["#8a6a3a","#5d6a52","#7c3d33","#46566a","#9a8354"].map(c=>mottled({color:c,roughness:.95},.45,.5));
    for(let i=0;i<13;i++){const g=new THREE.Mesh(new THREE.BoxGeometry(5.4,6,.9,3,3,1),pm[i%5]);g.castShadow=true;g.receiveShadow=true;this.patch.push({m:g,u:.12+.066*(i%13)*.95,a:1.5708+((i*0.618)%1-.5)*2.1});R.add(g);}
    // head
    const H=this.head=new THREE.Group();H.rotation.order="YXZ";R.add(H);
    const hg=mesh(headSDF,[-13,-22,-12],[13,19,18],.42);const P=hg.attributes.position,n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);
    for(let v=0;v<n;v++){const x=P.getX(v),y=P.getY(v),z=P.getZ(v),my=-7.9+.035*x*x;let w=y<my?clamp((z+2)/5)*clamp((y+22)/5):0;w*=clamp((7.2-Math.abs(x))/2)*.5+.5*(w>0?1:0);if(y>=my)w=0;else w*=1-Math.exp(-(my-y)*3)*(Math.abs(x)>4.6?clamp((Math.abs(x)-4.6)/1.4):0);si[v*4]=0;si[v*4+1]=1;sw[v*4]=1-w;sw[v*4+1]=w;}
    hg.setAttribute("skinIndex",new THREE.Uint16BufferAttribute(si,4));hg.setAttribute("skinWeight",new THREE.Float32BufferAttribute(sw,4));
    const b0=new THREE.Bone(),b1=this.jaw=new THREE.Bone();b1.position.set(0,-4,-1);b0.add(b1);const sk=new THREE.SkinnedMesh(hg,skin);sk.add(b0);sk.bind(new THREE.Skeleton([b0,b1]));sk.castShadow=sk.receiveShadow=true;sk.frustumCulled=false;H.add(sk);
    const inside=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshStandardMaterial({color:"#1a0806",roughness:1}));inside.scale.set(4.4,2.6,3.2);inside.position.set(0,-8,4.6);H.add(inside);
    const tm=mottled({color:"#c9b27a",roughness:.5},.35,1.2);for(let i=0;i<7;i++){const x=(i-3)*1.25,t=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.9+((i*37)%5)*.12,4,8),tm);t.position.set(x,-7.35+.03*x*x,7.7-Math.abs(x)*.28);t.rotation.z=(((i*53)%7)-3)*.05;H.add(t);
      if(i%2==0){const q=t.clone();q.position.set(x+.5,-8.2+4,8.3-Math.abs(x)*.28);b1.add(q);}}
    const em=new THREE.MeshPhysicalMaterial({map:eyeTex(),roughness:.16,clearcoat:1,clearcoatRoughness:.08,emissive:"#ffb040",emissiveIntensity:.0});this.eyeM=em;
    this.eye=[];this.lid=[];this.brow=[];const bm=mottled({color:"#4d4535",roughness:1},.4,1.6);
    for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(2.75,40,26),em);e.rotation.order="YXZ";const eg=new THREE.Group();eg.position.set(s*3.9,2.25,7.1);eg.add(e);H.add(eg);this.eye.push(e);
      const l=[];for(const q of[1,-1]){const m=new THREE.Mesh(new THREE.SphereGeometry(2.98,32,16,0,6.2832,0,1.5708),skin);if(!m.geometry.attributes.color){const c=new Float32Array(m.geometry.attributes.position.count*3).fill(.72);m.geometry.setAttribute("color",new THREE.BufferAttribute(c,3));}m.castShadow=true;if(q<0)m.rotation.z=Math.PI;const g=new THREE.Group();g.add(m);eg.add(g);l.push(g);}this.lid.push(l);
      const B=new THREE.Group();B.position.set(s*3.9,6.6,10.1);for(let k=0;k<16;k++){const u=k/15-.5;const c=rope([V(s*u*6.4,0,-Math.abs(u)*1.6),V(s*(u*6.4+.5),.5+.35*Math.sin(k*3),.7),V(s*(u*6.4+1.3),.25-.6*((k*7)%3)/3,1.0)],.26,bm,6);B.add(c);}H.add(B);this.brow.push(B);}
    // hair: a lifetime of string
    this.hair=[];const hm=["#8a7a58","#6f6247","#a3926a","#7d4a38"].map(c=>mottled({color:c,roughness:1},.35,1.3));
    for(let i=0;i<64;i++){const a=(i/64)*4.5+.95+Math.PI/2-.0,x=Math.cos(a-Math.PI/2)*8.9,zz=-Math.sin(a-Math.PI/2+0)*9.2;const ang=i/64*Math.PI*1.35-Math.PI*.175,X=Math.cos(ang)*9,Z=-Math.sin(ang)*9.4-.5;const L=13+((i*29)%17);
      const g=rope([V(X*.35,16,Z*.35),V(X*.86,11.5,Z*.86),V(X*1.07,4,Z*1.07),V(X*1.12+Math.sin(i*2.1)*.9,4-L*.5,Z*1.1+Math.cos(i*1.7)),V(X*1.05+Math.sin(i*1.3)*1.6,4-L,Z*1.08+Math.cos(i*2.7)*1.3)],.34+.16*((i*13)%5)/4,hm[i%4],16);H.add(g);this.hair.push(g);}
    for(let i=0;i<16;i++){const x=(i-7.5)*.36;const g=rope([V(x,-14.2,6.2+Math.cos(x)),V(x*1.3,-17,7.2),V(x*1.5+Math.sin(i*2)*.5,-20-((i*7)%5),6.6)],.22,hm[i%3],8);g.position.y=.6;g.position.z=-1;this.jaw.add(g);g.position.sub(V(0,-4,-1));}
    this._a=V();this._b=V();
  }
  // spine: s 0..1 from hip to collar, curving forward by `bend` radians at the top, turning by `yaw`
  spine(s,bend,yaw,P,T){const L=56,k=bend*s;const q=Math.abs(bend)<.001?0:(1-Math.cos(k))/bend,y=Math.abs(bend)<.001?s:Math.sin(k)/bend;const f=q*L,h=y*L;const cy=Math.cos(yaw*s),sy=Math.sin(yaw*s);P.set(this.hip.x+f*sy+this.sway*s,this.hip.y+h,this.hip.z+f*cy);if(T)T.set(Math.sin(k)*sy,Math.cos(k),Math.sin(k)*cy).normalize();return P;}
  // st: {bend,yaw,sway,look:Vector3,hands:[{p:Vector3,e:[x,y,z],c,sp}],lid,brow,jaw,eye:[x,y]}
  pose(st){
    this.sway=st.sway||0;const up=V(0,0,1),P=V(),T=V();
    this.coat.set((u,p,t)=>{if(u<.45){const k=u/.45;this.spine(0,st.bend,st.yaw,p,t);p.y-=40*(1-k);p.z-=1.5*(1-k);t.set(0,1,0);if(k>.8){const tt=V(0,1,0);}}else this.spine((u-.45)/.55,st.bend,st.yaw,p,t);},V(0,.0001,1),.78);
    for(const{m,u,a}of this.patch){const i=Math.round(u*(this.coat.R-1)),j=Math.round(((a/6.28318)%1+1)%1*this.coat.S),q=i*(this.coat.S+1)+j,p=this.coat.p,n=this.coat.g.attributes.normal;m.position.set(p[q*3],p[q*3+1],p[q*3+2]);this._a.set(n.getX(q),n.getY(q),n.getZ(q));this._b.copy(m.position).add(this._a);PM.lookAt(this._b,m.position,UPY);m.quaternion.setFromRotationMatrix(PM);}
    const C=V(),CT=V();this.spine(.93,st.bend,st.yaw,C,CT);const side=V(Math.cos(st.yaw),0,-Math.sin(st.yaw));
    for(const i of[0,1]){const s=i?1:-1,h=st.hands[i],S=C.clone().addScaledVector(side,s*15.5).addScaledVector(CT,-5),H=this.hand[i];
      H.position.copy(h.p);H.rotation.set(h.e[0],h.e[1]*1,h.e[2],"YXZ");H.curl(h.c,h.sp||0,h.th??h.c);H.updateMatrix();
      const prox=V(0,1,0).applyQuaternion(H.quaternion),W=h.p.clone().addScaledVector(prox,2.5);
      const D=W.clone().sub(S),d=D.length(),L1=60,L2=60,e=Math.min(d,L1+L2-1);const a=(L1*L1-L2*L2+e*e)/(2*e),hh=Math.sqrt(Math.max(0,L1*L1-a*a));D.normalize();
      const pole=V(s*1.1,-.35,-.75).addScaledVector(D,-V(s*1.1,-.35,-.75).dot(D)).normalize();const E=S.clone().addScaledVector(D,d*a/e).addScaledVector(pole,hh);
      const F=W.clone().addScaledVector(prox,15).lerp(E,.28);
      const cv=new THREE.CatmullRomCurve3([S.clone().addScaledVector(side,-s*5).addScaledVector(CT,1),S.clone().lerp(E,.12),S.clone().lerp(E,.55),E,F,W],false,"centripetal");const N=76,pts=cv.getSpacedPoints(N-1);
      this.arm[i].set((u,p,t)=>{const k=Math.round(u*(N-1));p.copy(pts[k]);t.copy(pts[Math.min(N-1,k+1)]).sub(pts[Math.max(0,k-1)]).normalize();},V(.31*s,.12,.94).normalize());
      const A=V(s*8.5,this.hip.y-4,this.hip.z),B=V(s*10.5,38,this.hip.z+6+ (st.knee||0)),G=V(s*11,2,-86);const lc=new THREE.CatmullRomCurve3([A,B,G]);this.leg[i].set((u,p,t)=>{lc.getPoint(u,p);lc.getTangent(u,t);},V(0,0,1));}
    this.spine(1,st.bend,st.yaw,P,T);const H=this.head;H.position.copy(P).addScaledVector(T,15).add(V(Math.sin(st.yaw)*7,2,Math.cos(st.yaw)*7));
    const L=st.look.clone().sub(H.position),yaw=Math.atan2(L.x,L.z),pit=-Math.atan2(L.y,Math.hypot(L.x,L.z));H.rotation.set(clamp(pit*.8,-.9,1.05),clamp(yaw*.85,-1.1,1.1),st.roll||0);H.updateMatrix();
    for(let i=0;i<2;i++){const ex=(st.eye?.[0]||0)+clamp(yaw*.25,-.4,.4),ey=(st.eye?.[1]||0)+clamp(pit*.25,-.3,.4);this.eye[i].rotation.set(ey,ex,0);const[t,b]=this.lid[i],s=i?1:-1;t.rotation.set(-1.02+st.lid*1.25+ey*.35,0,-s*(st.brow)*.18);b.rotation.set(1.02-st.lid*.45+ey*.2,0,0);
      const B=this.brow[i];B.rotation.z=-s*st.brow*.55;B.position.y=6.7+(st.browY||0)-st.lid*.5;}
    this.jaw.rotation.x=st.jaw;
    const sw=st.t||0;this.hair.forEach((h,i)=>{h.rotation.z=Math.sin(sw*.9+i*.5)*.018;h.rotation.x=Math.sin(sw*.7+i*.33)*.02-.0;});
  }
}
