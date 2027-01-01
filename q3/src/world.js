import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rng } from "../engine/core/rng.ts";
import { noiseCanvas, makeCanvas, toTexture } from "../engine/tex/textures.ts";
import { fieldFromCanvas, reliefMaterial, rubbleMaterial } from "../engine/tex/relief.ts";
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M4=(x,y,z,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,"YXZ")),V(sx,sy,sz));
// boxes whose texture keeps the same scale on every face
const box=(w,h,d,s=6)=>{const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,dim=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){const k=dim[i>>2];u.setXY(i,u.getX(i)*k[0]/s,u.getY(i)*k[1]/s);}return g;};
class Batch{constructor(){this.b={};}
 add(k,g,m,col="#ffffff"){g=g.index?g.toNonIndexed():g.clone();for(const a of Object.keys(g.attributes))if(!["position","normal","uv"].includes(a))g.deleteAttribute(a);g.applyMatrix4(m);const n=g.attributes.position.count,c=new Float32Array(n*3),q=new THREE.Color(col);for(let i=0;i<n;i++){c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b;}g.setAttribute("color",new THREE.BufferAttribute(c,3));(this.b[k]??=[]).push(g);}
 flush(scene,mats){for(const k in this.b){const m=new THREE.Mesh(mergeGeometries(this.b[k]),mats[k]);m.castShadow=k!=="glass"&&k!=="ground";m.receiveShadow=true;scene.add(m);}}}
const gable=(w,h,d,s=6)=>{ // two thick sloping slabs are added by roof(); this closes the triangular ends
  const v=[-w/2,0,d/2,w/2,0,d/2,0,h,d/2, w/2,0,-d/2,-w/2,0,-d/2,0,h,-d/2],g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(v,3));g.setAttribute("uv",new THREE.Float32BufferAttribute([0,0,w/s,0,w/2/s,h/s,0,0,w/s,0,w/2/s,h/s],2));g.computeVertexNormals();return g;};
const tiles=()=>{const S=512,{canvas,ctx}=makeCanvas(S),r=rng(5),R=12,C=12,h=S/R,w=S/C;ctx.fillStyle="#3b3230";ctx.fillRect(0,0,S,S);for(let j=0;j<=R;j++)for(let i=-1;i<=C;i++){const x=i*w+(j%2)*w/2,y=(R-1-j)*h,l=150+r()*75;const g=ctx.createLinearGradient(0,y,0,y+h*1.3);g.addColorStop(0,`rgb(${l*.75|0},${l*.72|0},${l*.7|0})`);g.addColorStop(1,`rgb(${l|0},${l*.97|0},${l*.95|0})`);ctx.fillStyle=g;ctx.strokeStyle="rgba(20,12,10,.8)";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x+1,y-h*.25,w-2,h*1.25,[0,0,w*.38,w*.38]);ctx.fill();ctx.stroke();}return canvas;};
const plank=()=>{const S=512,{canvas,ctx}=makeCanvas(S),r=rng(8);for(let i=0;i<8;i++){const l=165+r()*60;ctx.fillStyle=`rgb(${l|0},${l*.93|0},${l*.86|0})`;ctx.fillRect(i*64,0,64,S);for(let k=0;k<26;k++){ctx.strokeStyle=`rgba(50,30,15,${.05+r()*.16})`;ctx.lineWidth=1+r()*2;const x=i*64+r()*64;ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+r()*6,170,x-r()*6,340,x,S);ctx.stroke();}ctx.fillStyle="rgba(20,10,5,.75)";ctx.fillRect(i*64,0,3,S);}return canvas;};
const cobble=()=>{const S=1024,{canvas,ctx}=makeCanvas(S),r=rng(3);ctx.fillStyle="#6c655a";ctx.fillRect(0,0,S,S);const n=13,h=S/n;const P=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)P.push([(i+.5+(j%2)*.5+(r()-.5)*.42)*h,(j+.5+(r()-.5)*.42)*h,150+r()*62,r()]);
  const img=ctx.getImageData(0,0,S,S),D=img.data;for(let y=0;y<S;y++)for(let x=0;x<S;x++){let a=1e9,b=1e9,q=null;const cj=Math.floor(y/h),ci=Math.floor(x/h);for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++){const jj=((cj+dj)%n+n)%n,ii=((ci+di)%n+n)%n,p=P[jj*n+ii];let dx=Math.abs(p[0]-x);dx=Math.min(dx,S-dx);let dy=Math.abs(p[1]-y);dy=Math.min(dy,S-dy);const d=Math.hypot(dx,dy);if(d<a){b=a;a=d;q=p;}else if(d<b)b=d;}
    const e=Math.min(1,Math.max(0,(b-a-3)/17)),l=q[2]*(.56+.44*Math.sqrt(e)),k=(y*S+x)*4,t=q[3];D[k]=l*(1.02+.06*t);D[k+1]=l*.97;D[k+2]=l*(.94-.08*t);}ctx.putImageData(img,0,0);return canvas;};

export function buildWorld(scene){
  const B=new Batch(),r=rng(21),relief=(c,s,rough=.9,cav=.25)=>{const m=reliefMaterial(c,fieldFromCanvas(c),{repeat:[1,1],strength:s,cavity:cav,roughness:rough});m.vertexColors=true;return m;};
  const plaster=noiseCanvas({size:512,seed:4,dark:"#bdb5a8",light:"#ffffff",baseCells:5,octaves:6,contrast:1.1,grain:.05});
  const mats={wall:relief(plaster,2.2),roof:relief(tiles(),2.6,.85),wood:relief(plank(),1.6,.85),
    stone:rubbleMaterial({seed:9,size:512,courses:{rows:9,width:[1.1,2.4],rowVar:.35,joint:.14,round:.35,wobble:.2},light:"#d8d0c2",dark:"#b3a898",cavity:.12,mortar:"#a89c8a",repeat:[1,1],strength:1.7,variation:1.1}).material,
    plain:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75}),metal:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.35}),
    glass:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.15,metalness:.1,emissive:"#ffb45a",emissiveIntensity:0}),
    lamp:new THREE.MeshStandardMaterial({color:"#fff2d0",roughness:.4,emissive:"#ffbe66",emissiveIntensity:0})};
  mats.stone.vertexColors=true;
  // ground
  const cb=cobble(),gm=reliefMaterial(cb,fieldFromCanvas(cb),{repeat:[1,1],strength:1.6,cavity:.12,roughness:.72});mats.ground=gm;gm.vertexColors=true;
  {const g=new THREE.PlaneGeometry(150,150,1,1).rotateX(-Math.PI/2),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*9,u.getY(i)*9);B.add("ground",g,M4(0,0,0),"#e2d8ca");}
  const gc=noiseCanvas({size:512,seed:12,dark:"#4d6b35",light:"#93a65a",baseCells:8,octaves:6,contrast:1.2,grain:.12});const grassM=new THREE.MeshStandardMaterial({map:toTexture(gc,[60,60]),roughness:1});
  const hillH=(x,z)=>{const d=Math.hypot(x,z);const k=Math.max(0,d-78);return -.35+k*.16+Math.sin(x*.021+1)*Math.cos(z*.026)*k*.13+Math.sin(x*.05)*Math.sin(z*.045)*Math.min(k,60)*.05-(z<-50&&Math.abs(x)<60?k*.13:0);};
  {const g=new THREE.PlaneGeometry(1400,1400,140,140).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hillH(p.getX(i),p.getZ(i)));g.computeVertexNormals();const m=new THREE.Mesh(g,grassM);m.receiveShadow=true;scene.add(m);}
  // pines
  {const cone=[];for(let i=0;i<5;i++){const c=new THREE.ConeGeometry(3.1-i*.52,4.2,9,1,true);const p=c.attributes.position;for(let q=0;q<p.count;q++)if(p.getY(q)<0)p.setY(q,p.getY(q)+(q%2?.55:-.35));c.translate(0,3.6+i*2.3,0);cone.push(c.toNonIndexed());}const tg=new THREE.CylinderGeometry(.35,.5,3,7).toNonIndexed();tg.translate(0,1.2,0);
   const tree=mergeGeometries(cone);tree.computeVertexNormals();const N=620,im=new THREE.InstancedMesh(tree,new THREE.MeshStandardMaterial({color:"#ffffff",roughness:1,side:THREE.DoubleSide}),N),it=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({color:"#4b3828",roughness:1}),N);let c=0;const col=new THREE.Color();
   while(c<N){const a=r()*6.283,d=88+Math.pow(r(),.8)*230,x=Math.cos(a)*d,z=Math.sin(a)*d;if(z<-50&&Math.abs(x)<42&&z>-190)continue;const s=.9+r()*1.3,m=M4(x,hillH(x,z)-.4,z,r()*6,0,0,s,s*(1+r()*.35),s);im.setMatrixAt(c,m);it.setMatrixAt(c,m);im.setColorAt(c,col.setHSL(.33+r()*.07,.3+r()*.12,.16+r()*.08));c++;}
   im.castShadow=it.castShadow=true;im.frustumCulled=it.frustumCulled=false;scene.add(im,it);}
  const solids=[];
  const house=(x,z,ry,o)=>{const{w,h,d,c,rc,shut,lit}=o,at=(px,py,pz,a=0,b=0,e=0)=>M4(x,0,z,ry).multiply(M4(px,py,pz,a,b,e));const add=(k,g,m,col)=>B.add(k,g,m,col);
    solids.push({x,z,ry,w:w/2+.6,d:d/2+.6,h:h+o.rh});
    add("stone",box(w+.5,1.6,d+.5,7),at(0,.8,0));add("wall",box(w,h,d,9),at(0,h/2,0),c);
    add("wall",gable(w,o.rh,d,9),at(0,h,0),c);
    const L=Math.hypot(w/2,o.rh),a=Math.atan2(o.rh,w/2),ov=1.5;for(const s of[-1,1]){const g=box(L+ov,.55,d+2.2,7);add("roof",g,at(s*(w/4+ov*.5*Math.cos(a)),h+o.rh/2-ov*.5*Math.sin(a)+.3,0,0,0,-s*a),rc);add("wood",box(L+ov,.7,.3),at(s*(w/4+ov*.5*Math.cos(a)),h+o.rh/2-ov*.5*Math.sin(a)+.1,d/2+1.12,0,0,-s*a),"#8a6a4a");}
    add("roof",box(.9,.5,d+2.3),at(0,h+o.rh+.35,0),rc);
    add("stone",box(1.7,4.2,1.7,5),at(w*.24,h+o.rh*.75,-d*.2),"#c98a6a");add("stone",box(2.1,.4,2.1,5),at(w*.24,h+o.rh*.75+2.2,-d*.2),"#8a7a70");
    for(const sx of[-1,1])for(let q=0;q<h/1.5-1;q++)add("stone",box(q%2?1.5:1.0,1.25,.3,7),at(sx*(w/2-(q%2?.7:.45)),1.6+q*1.5+.6,d/2+.06),"#d6cbb8");
    const win=(px,py,pz,a,ww=2,wh=2.9)=>{const m=at(px,py,pz,a);const q=(k,g,X,Y,Z,c2)=>add(k,g,m.clone().multiply(M4(X,Y,Z)),c2);const isLit=r()<lit;q("glass",box(ww,wh,.1),0,0,.02,isLit?"#ffdca0":"#31404f");
      for(const s of[-1,1]){q("plain",box(.26,wh+.5,.34),s*(ww/2+.05),0,.12,"#f1ebdd");q("wood",box(ww*.52,wh+.3,.16,3),s*(ww*.5+ww*.3+.2),0,.1,shut);}
      for(const s of[-1,1])q("plain",box(ww+.4,.26,.34),0,s*(wh/2+.1),.12,"#f1ebdd");q("plain",box(.13,wh,.16),0,0,.1,"#f1ebdd");q("plain",box(ww,.13,.16),0,.25,.1,"#f1ebdd");q("stone",box(ww+1,.3,.7,5),0,-wh/2-.35,.2,"#d0c4b2");
      if(r()<.6){q("wood",box(ww+.5,.55,.65,3),0,-wh/2-.1,.5,"#7a5234");for(let f=0;f<7;f++)q("plain",new THREE.IcosahedronGeometry(.26,1),(f-3)*.33,-wh/2+.27+.08*(f%2),.55+.1*(f%3),["#d8433c","#f0c040","#e87aa0","#5f8a3c","#5f8a3c"][(r()*5)|0]);}};
    const n=Math.max(2,Math.round(w/5)),fl=Math.max(1,Math.round((h-4)/5));
    for(let j=0;j<=fl-1;j++)for(let i=0;i<n;i++){const px=(i-(n-1)/2)*(w/n);if(j===0&&i===(n>>1))continue;win(px,4+j*5.1,d/2,0);}
    win(0,h+o.rh*.34,d/2,0,1.5,1.9);for(const s of[-1,1])for(let i=0;i<2;i++)win(s*w/2,4+(fl-1)*5.1,(i-.5)*d*.5,s*Math.PI/2);
    const dx=((n>>1)-(n-1)/2)*(w/n);add("wood",box(2.5,4.9,.3,3),at(dx,2.5,d/2+.12),shut);add("stone",box(3.5,.7,.6,4),at(dx,5.3,d/2+.15));for(const s of[-1,1])add("stone",box(.5,5,.5,4),at(dx+s*1.5,2.5,d/2+.15));add("stone",box(3.6,.4,1.6,4),at(dx,.2,d/2+.9));add("metal",new THREE.SphereGeometry(.16,10,8),at(dx+.85,2.4,d/2+.36),"#d8b04a");
    if(o.awn){for(let i=0;i<9;i++)add("plain",box(w*.8/9,.14,3.4),at((i-4)*w*.8/9,6.9,d/2+1.55,0,.38),i%2?"#f5efe2":o.awn);}
  };
  const cols=["#e9b94e","#d9855f","#8fb0a4","#e6d6b4","#b9605a","#7f9cc0","#d7a0a0","#c9c48a","#f0e4cc","#a6b878"],roofs=["#b5553f","#8a4438","#6a5a5a","#a3623c","#5d6672"],shuts=["#3f6b5a","#31506e","#8a3a34","#5a4632","#6d7f3f"];
  const ring=[[-34,-32],[-4,-46],[15,-45],[35,-31],[42,-10],[43,11],[37,33],[18,45],[-3,47],[-24,42],[-40,27],[-44,7],[-43,-14]];
  ring.forEach(([x,z],i)=>house(x,z,Math.atan2(-x,-z),{w:13+r()*3,h:10+r()*4.5+(Math.abs(x)<20&&z<0?-1.5:0),d:12,rh:6+r()*2,c:cols[i%10],rc:roofs[i%5],shut:shuts[(i*3)%5],lit:.62,awn:i===3?"#c8453a":i===11?"#3f7a8a":i===5?"#d99a2e":null}));
  for(let i=0;i<24;i++){const a=i/24*6.283+.1,d=70+r()*6,x=Math.cos(a)*d,z=Math.sin(a)*d;if(z<-38&&Math.abs(x)<48)continue;house(x,z,Math.atan2(-x,-z),{w:13+r()*4,h:13+r()*6,d:12,rh:6.5+r()*2.5,c:cols[(i*3+1)%10],rc:roofs[(i*2)%5],shut:shuts[i%5],lit:.55});}
  // clock tower
  const T=V(-16,0,-21);{const a=(k,g,x,y,z,c,ry=0,rx=0,rz=0)=>B.add(k,g,M4(T.x+x,y,T.z+z,ry,rx,rz),c);solids.push({x:T.x,z:T.z,ry:0,w:3.9,d:3.9,h:46});
    a("stone",box(11,3.6,11,7),0,1.8,0);for(let i=0;i<3;i++)a("stone",box(8,2.7-i*.9,1.5,6),0,(2.7-i*.9)/2,6.2+i*1.5,"#e6dccb");
    a("stone",box(7,27,7,8),0,3.6+13.5,0);a("stone",box(8,.9,8,6),0,24,0,"#d8ccba");a("wall",box(7.6,10,7.6,8),0,29.5,0,"#ead9b6");a("stone",box(8.8,.8,8.8,6),0,34.8,0,"#d8ccba");
    const sp=new THREE.ConeGeometry(6.6,13,4,1).rotateY(Math.PI/4);{const u=sp.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*6,u.getY(i)*2.4);}a("roof",sp,0,41.6,0,"#5d7f86");a("metal",new THREE.CylinderGeometry(.12,.12,3,8),0,49,0,"#caa24a");a("metal",new THREE.SphereGeometry(.5,14,10),0,50,0,"#caa24a");
    a("wood",box(3,5,.3,3),-1.6,6.1,3.6,"#3f5f58");
    const cf=document.createElement("canvas");cf.width=cf.height=512;const g=cf.getContext("2d");g.fillStyle="#f6eeda";g.fillRect(0,0,512,512);g.translate(256,256);g.fillStyle="#2a201a";g.font="bold 58px Georgia,serif";g.textAlign="center";g.textBaseline="middle";["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((s,i)=>{const t=i/12*6.283;g.save();g.translate(Math.sin(t)*188,-Math.cos(t)*188);g.rotate(t);g.fillText(s,0,0);g.restore();});for(let i=0;i<60;i++){g.save();g.rotate(i/60*6.283);g.fillRect(-2,-246,i%5?3:7,14);g.restore();}
    const ft=new THREE.CanvasTexture(cf);ft.colorSpace=THREE.SRGBColorSpace;ft.anisotropy=8;mats.clock=new THREE.MeshStandardMaterial({map:ft,roughness:.5,emissive:"#ffd9a0",emissiveMap:ft,emissiveIntensity:0});const face=new THREE.Mesh(new THREE.CircleGeometry(3.2,48),mats.clock);face.position.set(T.x,29.5,T.z+3.86);scene.add(face);
    a("wood",new THREE.TorusGeometry(3.3,.28,12,48),0,29.5,3.9,"#8a5a34");
    for(const s of[-.75,.75])a("wood",box(.24,23.6,.24,3),1.6+s,3.6+11.8,4.55,"#a87848");for(let i=0;i<22;i++)a("wood",new THREE.CylinderGeometry(.11,.11,1.5,8).rotateZ(Math.PI/2),1.6,4.5+i*1.05,4.55,"#b98a58");}
  const hands=[1.7,2.6].map((l,i)=>{const g=new THREE.Group(),m=new THREE.Mesh(new RoundedBoxGeometry(i?.2:.3,l,.1,2,.04),new THREE.MeshStandardMaterial({color:"#1e1612",roughness:.5}));m.position.y=l/2-.3;g.add(m);g.position.set(T.x,29.5,T.z+4+.12*i);scene.add(g);return g;});
  // lamps
  const lamps=[[-25,-9],[10,-16],[24,6],[-24,10],[20,27],[-14,31]];lamps.forEach(([x,z])=>{const c="#26302e",a=(k,g,px,py,pz,cc=c,rx=0)=>B.add(k,g,M4(x+px,py,z+pz,0,rx),cc);a("metal",new THREE.CylinderGeometry(.5,.65,.9,10),0,.45,0);a("metal",new THREE.CylinderGeometry(.16,.24,8.6,10),0,4.7,0);a("metal",new THREE.CylinderGeometry(.62,.36,.3,6),0,9.1,0);a("lamp",new THREE.CylinderGeometry(.58,.36,1.5,6),0,10,0);a("metal",new THREE.ConeGeometry(.95,.8,6),0,11.15,0);for(let i=0;i<6;i++){const t=(i+.5)/6*6.283;a("metal",new THREE.CylinderGeometry(.05,.05,1.6,5),Math.sin(t)*.5,10,Math.cos(t)*.5);}});
  // fountain, benches, barrels, flower tubs
  {const f=(k,g,x,y,z,c)=>B.add(k,g,M4(-2+x,y,-20+z),c);f("stone",new THREE.CylinderGeometry(5,5.3,1.5,28,1),0,.75,0,"#d8cfc0");f("glass",new THREE.CylinderGeometry(4.3,4.3,.1,28),0,1.55,0,"#4f7f92");f("stone",new THREE.CylinderGeometry(.6,.9,4,12),0,2.8,0);f("stone",new THREE.CylinderGeometry(2,.7,.8,20),0,4.9,0,"#d8cfc0");f("stone",new THREE.SphereGeometry(.7,16,12),0,5.7,0);solids.push({x:-2,z:-20,ry:0,w:5,d:5,h:5});}
  for(const[x,z,ry]of[[-24,-2,1.3],[26,17,-1.9],[-9,36,2.6]])for(let i=0;i<4;i++){B.add("wood",box(4.6,.16,.42,3),M4(x,0,z,ry).multiply(M4(0,1.55,(i-1.5)*.48)),"#a06a3c");if(i<3)B.add("wood",box(4.6,.4,.14,3),M4(x,0,z,ry).multiply(M4(0,2.1+i*.5,-1-.08*i,0,-.15)),"#a06a3c");if(i<2)B.add("metal",box(.22,1.5,1.8),M4(x,0,z,ry).multiply(M4((i?1:-1)*1.9,.78,0)),"#26302e");}
  for(const[x,z]of[[25,-9],[26.5,-7.2],[-28,16],[-30,14.5],[31,20]]){B.add("wood",new THREE.CylinderGeometry(1,1,2.5,18,3),M4(x,1.25,z),"#9a6436");for(const y of[.5,2])B.add("metal",new THREE.CylinderGeometry(1.05,1.05,.18,18),M4(x,y,z),"#4a4642");}
  for(const[x,z]of[[-8,-36],[24,-30],[33,4],[-34,-3],[-31,35],[27,36],[6,37]]){B.add("wood",new THREE.CylinderGeometry(1.3,1,1.6,16),M4(x,.8,z),"#8a5a34");for(let i=0;i<22;i++){const t=r()*6.3,q=Math.sqrt(r())*1.4;B.add("plain",new THREE.IcosahedronGeometry(.3+r()*.2,1),M4(x+Math.cos(t)*q,1.9+r()*.8,z+Math.sin(t)*q),["#4f7a38","#5f8a3c","#3f6a34","#d8433c","#f0c040","#e87aa0"][(r()*6)|0]);}}
  // bunting strings over the square
  const flagC=["#d8433c","#f0c040","#4f8fae","#5f9a5c","#e6e0d0"];for(const[a,b]of[[V(-12,24,-19),V(34,13,-27)],[V(36,13,-8),V(33,13,29)],[V(-37,13,-12),V(-34,13,24)],[V(-34,13,24),V(-3,14,41)]]){const n=22,pt=u=>a.clone().lerp(b,u).add(V(0,-4*4*u*(1-u),0));const cv=new THREE.CatmullRomCurve3([0,.25,.5,.75,1].map(pt));B.add("plain",new THREE.TubeGeometry(cv,24,.07,5),M4(0,0,0),"#d8cbb0");const dir=b.clone().sub(a),ry=-Math.atan2(dir.z,dir.x);for(let i=1;i<n;i++){const p=pt(i/n),g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute([-.6,0,.01,0,-1.5,.01,.6,0,.01,.6,0,-.01,0,-1.5,-.01,-.6,0,-.01],3));g.setAttribute("uv",new THREE.Float32BufferAttribute(new Array(12).fill(0),2));g.computeVertexNormals();B.add("plain",g,M4(p.x,p.y-.05,p.z,ry),flagC[i%5]);}}
  // cafe table and baker's stall
  B.add("wood",new THREE.CylinderGeometry(1.7,1.7,.2,24),M4(13,2.9,5),"#b07a48");B.add("metal",new THREE.CylinderGeometry(.14,.14,2.8,8),M4(13,1.45,5),"#26302e");B.add("metal",new THREE.CylinderGeometry(.9,1,.15,16),M4(13,.08,5),"#26302e");
  const ST=V(17,0,-9),sr=-.75,sa=(k,g,x,y,z,c,rx=0)=>B.add(k,g,M4(ST.x,0,ST.z,sr).multiply(M4(x,y,z,0,rx)),c);sa("wood",box(8,2.9,2.2,4),0,1.45,0,"#b5814e");sa("wood",box(8.6,.25,2.9,4),0,3,0,"#8a5a34");for(const x of[-4,4])for(const z of[-1.2,1.2])sa("wood",box(.28,8.4,.28,3),x,4.2,z,"#8a5a34");for(let i=0;i<10;i++)sa("plain",box(.92,.16,4.4),(i-4.5)*.92,8.55,0,i%2?"#f5efe2":"#c8453a",.2);
  solids.push({x:ST.x,z:ST.z,ry:sr,w:4.5,d:2,h:3});
  B.flush(scene,mats);
  return{mats,hands,T,stall:{p:ST,ry:sr},solids,lamps};
}
// ---- props
const pm=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,...o});
const grp=(...ms)=>{const g=new THREE.Group();ms.forEach(m=>{m.castShadow=m.receiveShadow=true;g.add(m);});return g;};
const mk=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);return q;};
const steel=()=>pm("#c9ccd0",{metalness:.55,roughness:.3});
export const P={
  spoon:()=>{const b=mk(new THREE.SphereGeometry(.3,18,12),steel(),0,-.75);b.scale.set(1,1.35,.35);return grp(b,mk(new THREE.CapsuleGeometry(.07,1.3,4,8),steel(),0,.2));},
  cone:()=>grp(mk(new THREE.ConeGeometry(.42,1.3,16),pm("#c98a45",{roughness:.9}),0,-.45,0,Math.PI),mk(new THREE.SphereGeometry(.5,20,14),pm("#f6b9c8"),0,.35),mk(new THREE.SphereGeometry(.4,20,14),pm("#fff3da"),.05,.95)),
  hat:(c="#3c4f6b")=>grp(mk(new THREE.CylinderGeometry(1.15,1.2,.12,26),pm(c,{roughness:.95})),mk(new THREE.CylinderGeometry(.6,.72,.75,24),pm(c,{roughness:.95}),0,.4),mk(new THREE.CylinderGeometry(.735,.74,.2,24),pm("#d8b04a"),0,.15)),
  cup:(c="#e8e2d2")=>grp(mk(new THREE.CylinderGeometry(.42,.32,.75,20,1,false),pm(c,{roughness:.3})),mk(new THREE.TorusGeometry(.23,.07,8,16),pm(c,{roughness:.3}),.5,0,0),mk(new THREE.CylinderGeometry(.37,.37,.02,18),pm("#5a3218"),0,.38)),
  teapot:(c="#4f8fae")=>{const b=mk(new THREE.SphereGeometry(.8,22,16),pm(c,{roughness:.25}));b.scale.y=.82;return grp(b,mk(new THREE.CylinderGeometry(.1,.22,1,10),pm(c,{roughness:.25}),.95,.2,0,0,0,-.85),mk(new THREE.TorusGeometry(.42,.09,8,18),pm(c,{roughness:.25}),-.85,.05,0),mk(new THREE.SphereGeometry(.16,12,8),pm("#e6d6b4"),0,.76),mk(new THREE.CylinderGeometry(.4,.45,.1,18),pm("#e6d6b4"),0,.6));},
  bun:()=>{const b=mk(new THREE.SphereGeometry(.55,18,12),pm("#c9813a",{roughness:.7}));b.scale.y=.68;return grp(b,mk(new THREE.TorusGeometry(.3,.05,6,14),pm("#f0d8a8"),0,.3,0,1.57));},
  book:(c="#7c3d33")=>grp(mk(new RoundedBoxGeometry(1.3,.35,1.7,2,.05),pm(c)),mk(new THREE.BoxGeometry(1.24,.24,1.66),pm("#f0e8d4"),.07,0,.03)),
  umbrella:(c="#8a3a5a")=>grp(mk(new THREE.ConeGeometry(1.9,.9,10,1,true),pm(c,{side:THREE.DoubleSide,flatShading:true}),0,1.4),mk(new THREE.CylinderGeometry(.06,.06,3.4,8),pm("#4a3424"),0,.2),mk(new THREE.TorusGeometry(.25,.07,8,12,3.14),pm("#4a3424"),.25,-1.5,0,0,0,3.14)),
  chair:(c="#a06a3c")=>grp(mk(new THREE.BoxGeometry(1.6,.2,1.6),pm(c),0,0),mk(new THREE.BoxGeometry(1.6,1.7,.2),pm(c),0,.95,-.7),...[-1,1].flatMap(x=>[-1,1].map(z=>mk(new THREE.BoxGeometry(.18,1.5,.18),pm(c),x*.65,-.8,z*.65)))),
  ball:()=>grp(mk(new THREE.SphereGeometry(.75,22,16),pm("#d8433c")),mk(new THREE.TorusGeometry(.75,.09,8,26),pm("#f5efe2"))),
  pan:()=>grp(mk(new THREE.CylinderGeometry(.95,.8,.3,22),pm("#3a3a3e",{metalness:.5})),mk(new THREE.BoxGeometry(1.7,.14,.25),pm("#5a3a22"),1.6,0)),
  coin:()=>grp(mk(new THREE.CylinderGeometry(.34,.34,.08,22),pm("#e8b83a",{metalness:.6,roughness:.25}),0,0,0,1.57)),
  piano:()=>{const k="#1d1716",m=pm(k,{roughness:.22});const g=grp(mk(new RoundedBoxGeometry(5.6,4.2,1.7,2,.08),m,0,.2),mk(new THREE.BoxGeometry(5.6,.35,1.3),m,0,-.4,1.3),mk(new THREE.BoxGeometry(5.2,.12,.95),pm("#f6f1e4"),0,-.18,1.4),mk(new THREE.BoxGeometry(.4,1.7,.4),m,-2.5,-1.3,1.6),mk(new THREE.BoxGeometry(.4,1.7,.4),m,2.5,-1.3,1.6),mk(new THREE.BoxGeometry(3.2,1,.08),pm("#caa24a",{metalness:.5}),0,1.2,.88));for(let i=0;i<18;i++)if(i%7!=2&&i%7!=6)g.add(mk(new THREE.BoxGeometry(.16,.1,.55),m,-2.45+i*.288,-.08,1.18));return g;},
  mitten:()=>{const m=pm("#d3252b",{roughness:1}),a=mk(new RoundedBoxGeometry(.95,1,.8,3,.3),m,0,.1),b=mk(new THREE.CapsuleGeometry(.2,.35,4,10),m,.6,.05,0,0,0,-.6),c=mk(new RoundedBoxGeometry(1,.34,.86,3,.12),pm("#f6f0e4",{roughness:1}),0,-.5);return grp(a,b,c);},
  scissors:()=>{const g=new THREE.Group();g.b=[-1,1].map(s=>{const q=grp(mk(new THREE.BoxGeometry(.14,1.4,.05),steel(),0,.7),mk(new THREE.TorusGeometry(.25,.07,8,16),pm("#d8433c"),s*.15,-.4));g.add(q);return q;});return g;},
};
// string between two moving points
export class Str{constructor(scene,r=.05,c="#efe3c4"){this.n=14;this.r=r;this.g=new THREE.TubeGeometry(new THREE.LineCurve3(V(0,0,0),V(0,1,0)),this.n,r,5);this.m=new THREE.Mesh(this.g,new THREE.MeshStandardMaterial({color:c,roughness:1}));this.m.frustumCulled=false;this.m.castShadow=true;scene.add(this.m);}
 set(a,b,sag=.6){const p=this.g.attributes.position,d=b.clone().sub(a);let s=V(0,1,0).cross(d);if(s.lengthSq()<1e-5)s=V(1,0,0);s.normalize();const u=d.clone().normalize().cross(s).normalize();let q=0;for(let i=0;i<=this.n;i++){const k=i/this.n,x=a.x+d.x*k,y=a.y+d.y*k-4*sag*k*(1-k),z=a.z+d.z*k;for(let j=0;j<=5;j++){const t=j/5*6.283,c=Math.cos(t)*this.r,e=Math.sin(t)*this.r;p.setXYZ(q++,x+s.x*c+u.x*e,y+s.y*c+u.y*e,z+s.z*c+u.z*e);}}p.needsUpdate=true;this.g.computeVertexNormals();}}
