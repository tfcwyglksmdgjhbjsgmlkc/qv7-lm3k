import * as THREE from "three";
import { Avatar } from "../engine/avatar/build.ts";
import { buildSky } from "../engine/looks/sky.ts";
import { contactShadow } from "../engine/looks/index.ts";
import { makePipeline, applyToneMapping } from "../engine/post/pipeline.ts";
import { hash01 } from "../engine/core/rng.ts";
import { Giant, makeHand, noise3, mottled } from "./giant.js";
import { buildWorld, P, Str, V } from "./world.js";
import{addExtras}from"./extras.js";
import WD from "../words.json";
const D=Math.PI/180,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x);return x*x*(3-2*x);},lerp=(a,b,k)=>a+(b-a)*k;
// ---- timing: everything hangs on the spoken words
const S=WD.sent.map(s=>s[0]),E_=WD.sent.map(s=>s[1]);export const DUR=WD.dur;
const byS=WD.sent.map((_,i)=>WD.anc.filter(w=>w.s===i));
const W=(s,i)=>{const a=byS[s];return a[i<0?a.length+i:i].t;};
const EZ={s:sm,l:x=>cl(x),in:x=>cl(x)**2,out:x=>1-(1-cl(x))**2,back:x=>{x=cl(x);const c=1.6;return 1+(c+1)*(x-1)**3+c*(x-1)**2;},step:x=>x>=1?1:0};
const tr=keys=>t=>{if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(t<keys[i][0]){const a=keys[i-1],b=keys[i],k=EZ[b[2]||"s"]((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,q)=>lerp(v,b[1][q],k)):lerp(a[1],b[1],k);}return keys[keys.length-1][1];};
const stepT=keys=>t=>{let v=keys[0][1];for(const k of keys)if(k[0]<=t)v=k[1];return v;};

export function make(width,height,q){
const canvas=document.createElement("canvas");const R=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(width*q.ss,height*q.ss,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(47,width/height,.35,4000);
const post={toneMapping:"aces",exposure:1.0,bloom:{strength:.28,radius:.6,threshold:.92},...(q.ao?{ao:{radius:1.6,intensity:.85}}:{}),grade:{saturation:1.22,contrast:1.06,lift:[.012,.014,.022],gain:[1,1,1],gamma:1.04,vignette:.22}};
const sky=buildSky({top:"#4f86c6",horizon:"#d9e4ee",gradientHeight:.55,haze:"#e8e6e0",hazeHeight:.05,cloudLight:"#ffffff",cloudDark:"#a9b4c6",cloudCover:.5,cloudScale:1.3,cloudSeed:4},3000);scene.add(sky);
scene.fog=new THREE.FogExp2("#cfd8e2",.003);
const hemi=new THREE.HemisphereLight("#cfe0ff","#8a7a64",1),key=new THREE.DirectionalLight("#fff0d8",3);key.castShadow=true;key.shadow.mapSize.set(q.sh,q.sh);const EXT=52;Object.assign(key.shadow.camera,{left:-EXT,right:EXT,top:EXT,bottom:-EXT,near:10,far:420});key.shadow.bias=-.0006;key.shadow.normalBias=.09;key.shadow.radius=3;scene.add(hemi,key,key.target);
const world=buildWorld(scene);
const pl=[[-25,-9],[10,-16],[20,27]].map(([x,z])=>{const l=new THREE.PointLight("#ffb765",0,34,1.5);l.position.set(x,10,z);scene.add(l);return l;});
// ---- time of day
const C=s=>{const c=new THREE.Color(s);return[c.r,c.g,c.b];};
const TOD={ // top, horizon, haze, cloudLight, cloudDark, fog, density, hemiSky, hemiGround, hemiI, key, keyI, keyDir, glow, exposure
 day:["#3f7fc8","#bcd6ee","#dfe7ec","#ffffff","#a8b8d0","#c3d3e2",.0026,"#cfe2ff","#9a8666",1.15,"#fff0d2",3.5,[-.55,.72,.6],.0,1.0],
 dusk:["#4a4f86","#f0a878","#ffc48e","#ffc9a0","#6e5a80","#cf9c8e",.0034,"#b9a6c8","#6a4f48",.95,"#ffb070",2.6,[-.75,.36,.55],.9,1.0],
 night:["#0a1a44","#27498c","#35589a","#5a78b4","#122250","#24407c",.0042,"#7fa2ea","#3a4666",1.55,"#bcd2ff",2.3,[.5,.72,.6],1.5,1.05],
 rain:["#10203c","#2c4468","#3a5478","#55709a","#182a48","#2c4468",.0075,"#8fb0e0","#46546e",1.6,"#c4d8ff",1.5,[.4,.8,.6],1.4,1.05],
 dawn:["#5a7fc0","#ffd2b0","#ffe0c4","#ffe4d4","#9a94b8","#e2c8c0",.0034,"#ffe2d4","#8a7664",1.1,"#ffd0a0",3.0,[-.7,.42,.6],.35,1.0],
};
const pal=Object.fromEntries(Object.entries(TOD).map(([k,v])=>[k,v.map(x=>typeof x==="string"?C(x):x)]));
const TT=[[0,"day"],[S[11]-.6,"day"],[W(11,6),"dusk"],[W(12,8),"night"],[S[14]-.2,"night"],[S[14]+1.2,"rain"],[E_[17]+.1,"rain"],[S[19]-.5,"night"],[S[22]+.3,"night"],[S[23]+.7,"dawn"],[S[24]+.5,"day"],[S[38]+2.6,"day"],[S[39]-.25,"dusk"],[S[39]+.35,"night"]];
const tod=t=>{let i=1;while(i<TT.length-1&&t>=TT[i][0])i++;const a=pal[TT[i-1][1]],b=pal[TT[i][1]],k=sm((t-TT[i-1][0])/(TT[i][0]-TT[i-1][0]));return a.map((v,j)=>Array.isArray(v)?v.map((x,m)=>lerp(x,b[j][m],k)):lerp(v,b[j],k));};
const wet=tr([[S[14]-.1,0],[S[14]+.9,1],[E_[17],1],[S[18]+1.4,0]]);

// ---- cast
const skinA="#f0b98d",skinB="#a8683f",skinC="#e0a070",skinD="#7a4a30";
const DEF={
 kid:{skin:skinA,hair:{style:"curly",color:"#c8602a"},outfit:{torso:{kind:"stripes",color:"#f2ead8",color2:"#2f8f93",bands:5},sleeves:{color:"#f2ead8",length:.82},legs:{color:"#35506f",shoes:"#e6b23a"}}},
 dad:{skin:skinA,hair:{style:"sidePart",color:"#8a4420"},outfit:{torso:{kind:"coat",color:"#4a6a48",trim:"#d8b04a"},sleeves:{color:"#e8dcc2",length:.84},legs:{color:"#5a4232",shoes:"#2a1c14"}}},
 baker:{skin:skinC,hair:{style:"bald",color:"#333"},outfit:{torso:{kind:"coat",color:"#f2eee4",trim:"#b8502e"},sleeves:{color:"#f2eee4",length:.82},legs:{color:"#7b8796",shoes:"#3a2a20"}}},
 lady:{skin:skinD,hair:{style:"bun",color:"#2a1a16"},outfit:{torso:{kind:"plaid",color:"#c9652e",color2:"#f0c879"},sleeves:{color:"#c9652e",length:.8},legs:{color:"#5b3a5a",shoes:"#2a1c20"}}},
 man:{skin:skinB,hair:{style:"tufts",color:"#3a2a20"},outfit:{torso:{kind:"varsity",color:"#35506f",strip:"#e8dcc2"},sleeves:{color:"#35506f",length:.84},legs:{color:"#8a7a5a",shoes:"#2a1c14"}}},
 mayor:{skin:skinA,hair:{style:"sidePart",color:"#d8d4cc"},outfit:{torso:{kind:"coat",color:"#6a2f48",trim:"#e8c04a"},sleeves:{color:"#6a2f48",length:.85},legs:{color:"#3a3038",shoes:"#1c1416"}}},
 granny:{skin:skinC,hair:{style:"bun",color:"#c9c6c2"},outfit:{torso:{kind:"plaid",color:"#5d7f6a",color2:"#d8e0c0"},sleeves:{color:"#5d7f6a",length:.84},legs:{color:"#4a4a5a",shoes:"#3a2a2a"}}},
 post:{skin:skinD,hair:{style:"beanie",color:"#2f6fae"},outfit:{torso:{kind:"coat",color:"#2f6fae",trim:"#f0c040"},sleeves:{color:"#2f6fae",length:.84},legs:{color:"#2a3a54",shoes:"#1a1a20"}}},
 girl:{skin:skinB,hair:{style:"ponytail",color:"#2a1c18"},outfit:{torso:{kind:"plain",color:"#e6b23a"},sleeves:{color:"#f2ead8",length:.6},legs:{color:"#7a8fb0",shoes:"#d8433c"}}},
 fisher:{skin:skinA,hair:{style:"rainHat",color:"#d99a2e"},outfit:{torso:{kind:"coat",color:"#d99a2e",trim:"#5a4020"},sleeves:{color:"#d99a2e",length:.85},legs:{color:"#3f5a4a",shoes:"#22282a"}}},
 kid2:{skin:skinD,hair:{style:"curly",color:"#1f1612"},outfit:{torso:{kind:"stripes",color:"#e8c04a",color2:"#8a3a5a",bands:4},sleeves:{color:"#e8c04a",length:.7},legs:{color:"#3f5a7a",shoes:"#f0ead8"}}},
};
const CH=["L.shoulderPitch","L.shoulderRoll","R.shoulderPitch","R.shoulderRoll","L.hipPitch","R.hipPitch","headPitch","headYaw","headRoll","torsoPitch"],SHORT={La:0,Lr:1,Ra:2,Rr:3,Lh:4,Rh:5,hp:6,hy:7,hr:8,tp:9};
const pz=o=>{const a=new Array(10).fill(0);for(const k in o)a[SHORT[k]]=o[k];return a;};
const actors={};
// follow-through: poses pass through a damped spring (small overshoot, then settle), shifted forward so word timing stays exact
const SPR=(()=>{const w=22.6,z=.6,wd=w*Math.sqrt(1-z*z),st=x=>x<=0?0:1-Math.exp(-z*w*x)*(Math.cos(wd*x)+z*w/wd*Math.sin(wd*x)),h=.026,a=[];let q=0;for(let i=0;i<13;i++){const k=st((i+.5)*h)-st((i-.5)*h);a.push([i*h-.048,k]);q+=k;}a.forEach(k=>k[1]/=q);return a;})();
const springy=f=>t=>{let o=null;for(const[d,k]of SPR){const v=f(t-d);if(!o)o=v.map(x=>x*k);else for(let j=0;j<o.length;j++)o[j]+=v[j]*k;}return o;};
function actor(id,o){const av=new Avatar(DEF[o.def||id]);av.root.scale.setScalar(o.sc||1);scene.add(av.root);const blob=contactShadow(3.6*(o.sc||1),.55);scene.add(blob);
  const pos=tr(o.pos.map(k=>[k[0],[k[1],k[2],k[3],k[4]??0,k[5]??0,k[6]??0],k[7]||"s"])),pose=springy(tr((o.pose||[[0,{}]]).map(k=>[k[0],pz(k[1]),k[2]||"s"]))),face=stepT(o.face||[[0,"neutralTalk"]]);
  const N=Math.ceil(DUR*20)+2,dist=new Float32Array(N);for(let i=1;i<N;i++){const a=pos((i-1)/20),b=pos(i/20),d=Math.hypot(b[0]-a[0],b[2]-a[2]);dist[i]=dist[i-1]+(d<4?d:0);}
  const A={id,av,blob,o,pos,anchor:{L:av.handAnchor("L"),R:av.handAnchor("R")},vis:o.vis?stepT(o.vis):()=>true,seed:Object.keys(actors).length*7+3,
   eval(t){const p=pos(t),a=pose(t).slice(),i=cl(t*20,0,N-2),k=Math.floor(i),ds=lerp(dist[k],dist[k+1],i-k),v0=(dist[Math.min(N-1,k+2)]-dist[Math.max(0,k-1)])/(3/20),air=p[1]>.2&&!o.ride?0:1;const wk=cl(v0/5)*(o.nowalk&&o.nowalk(t)?0:air),run=cl((v0-9)/9),ph=ds/(o.sc||1)/(run>.5?2.1:1.5);
    const sw=Math.sin(ph)*(36+18*run)*wk;a[4]+=sw;a[5]-=sw;if(!o.holdArms||!o.holdArms(t)){a[0]-=sw*.9;a[2]+=sw*.9;}a[9]+=run*wk*14;
    const sd=A.seed;const idle=id==="kid"||id==="dad"?0:1;a[7]+=Math.sin(t*.8+sd)*2.5+idle*Math.sin(t*.43+sd*1.7)*Math.sin(t*1.1+sd)*9;a[6]+=idle*Math.sin(t*1.9+sd)*2;a[9]+=Math.sin(t*2+sd)*.7;a[8]+=Math.sin(t*1.1+sd*2)*1.5;a[1]+=1.5+Math.sin(t*1.7+sd)*1.5;a[3]+=1.5+Math.sin(t*1.7+sd+.4)*1.5;
    const ob={};CH.forEach((c,j)=>ob[c]=a[j]);ob.rootY=Math.abs(Math.sin(ph))*.16*wk+Math.sin(t*2+sd)*.012;av.setPose(ob);
    av.root.position.set(p[0],p[1],p[2]);av.root.rotation.set(p[4]*D,p[3]*D,p[5]*D,"YXZ");av.root.visible=A.vis(t);blob.visible=A.vis(t)&&p[1]<7&&!o.noblob?.(t);blob.position.set(p[0],.06,p[2]);blob.material.opacity=cl(1-p[1]/7);
    const fr=Math.floor(t*12),bl=((fr+sd*5)%44)<2;let mouth;if(o.talk&&o.talk(t)){const w=WD.words.find((w,i)=>t>=w.t&&t<(WD.words[i+1]?.t??1e9)&&t<w.t+.34);if(w)mouth=["bigD","smallD","o","smallD"][Math.floor((t-w.t)*11)%4];}
    av.setExpression(face(t),{mouth,blink:bl,look:o.look?.(t)});}};
  actors[id]=A;return A;}
// kid's story
const TW=world.T,cat=V(-9,0,2);
const jumpT=W(12,4),catchT=W(12,13),slip=W(15,2),fallT=W(16,0)+.05,grabT=W(17,8)+.15,dropT=W(24,4),mitT=W(27,-3),reachT=W(29,5),allT=S[30],dadRel=W(31,11)-.25,dadLand=W(33,0),throwAll=dropT;
const ladX=TW.x+1.6,ladZ=TW.z+5.45;
const kid=actor("kid",{sc:.8,
 pos:[[0,3,0,14,0],[S[1]+1,3,0,14,0],[S[1]+1.1,3,0,14,0],[S[8],3,0,14,0],[S[8]+.05,8,0,-1,20],[E_[10],8,0,-1,10],[W(11,7),8,0,-1],[W(11,7)+.04,-17.5,2.7,-14.9,0],
  [jumpT,-17.5,2.7,-14.9,0],[jumpT+.28,-17.1,5.3,-12.6,0,0,0,"out"],[jumpT+.72,-16.2,1.7,-10.0,0,0,0,"in"],[S[13]-.25,-16.2,1.7,-10.0,0],...Array.from({length:24},(_,i)=>{const k=(i+1)/24,a=(-360*sm(k))*D;return[S[13]-.25+k*(E_[13]+.1-S[13]+.25),-16.2-Math.sin(a)*1.1,1.7,-8.9-Math.cos(a)*1.1,a/D,0,0,"l"];}),[S[14]+.2,-12.6,0,-8.5,200],[fallT,-12.6,0,-8.5,200],[fallT+.55,-14,0,-10,190],[E_[17]+.15,-14,0,-10,190],
  [E_[17]+.9,-16,-.32,-11.9,0],[E_[22]+.1,-16,-.32,-11.9,0],[S[23]-.021,-16,-.32,-11.9,0],[S[23]-.02,0,0,13,0],[E_[31]-.9,0,0,13,0],[S[32],0,0,13,-60],[S[32]+.25,0,0,13,-120],[E_[32]+.2,-9,0,2.0,-140,0,0,"l"],[dadLand,-9,0,1.4,-90],[S[34]+.3,-9,0,1.4,-20],
  [S[36]+.2,-9,0,1.4,60],[E_[36]+.1,-.6,0,10.9,45],[S[37]+.4,-.6,0,10.9,45],[W(37,10),.3,0,10.7,178],[S[38]+.3,.3,0,10.7,178],[S[38]+1.6,-.6,0,10.9,20],[DUR,-.6,0,10.9,20]],
 nowalk:t=>t>jumpT-.1&&t<E_[13]+.3||t>E_[17]&&t<S[23]+.2||t>S[8]-.1&&t<S[8]+.3||t>W(11,7)-.2&&t<W(11,7)+.4,
 pose:[[0,{Ra:72,Rr:8,La:10}],[W(0,3)-.05,{Ra:72,Rr:8,La:10}],[W(0,3)+.3,{Ra:60,Rr:40,La:55,Lr:35,hp:24}],[W(0,7)-.15,{Ra:40,Rr:50,La:45,Lr:45,hp:10}],[W(0,8),{Ra:150,Rr:28,La:150,Lr:28,hp:-32,tp:-10}],[S[1]+1.2,{Ra:20,La:20,hp:-38}],
  [S[9],{La:0,Ra:0}],[W(9,3),{La:38,Lr:42,Ra:38,Rr:42,hr:8}],[S[10]+.2,{Ra:105,Rr:12,hr:-5}],[W(10,4),{Ra:50,Rr:12,hp:14}],[E_[10],{Ra:10}],
  [jumpT-.35,{}],[jumpT-.05,{tp:22,La:-50,Ra:-50,hp:-12}],[jumpT+.25,{La:165,Lr:22,Ra:165,Rr:22,Lh:30,Rh:-25}],[jumpT+.72,{La:150,Ra:150,Lr:38,Rr:38,Lh:-18,Rh:-18,hp:8}],[S[13]-.1,{La:150,Ra:150,Lr:34,Rr:34,hp:10,Lh:-25,Rh:-25}],[S[13]+.5,{La:160,Ra:160,Lr:55,Rr:55,Lh:-48,Rh:-48,hp:-4}],[E_[13],{La:150,Ra:150,Lr:40,Rr:40,Lh:-25,Rh:-25}],[S[14]+.5,{hp:-30}],[slip,{hp:-38}],
  [fallT+.1,{hp:-45,La:60,Ra:60}],[fallT+.5,{hp:-40,La:110,Ra:110,Lr:14,Rr:14}],[grabT,{hp:-50,La:140,Ra:140,Lr:14,Rr:14}],[E_[17],{hp:-52,La:165,Ra:165,Lr:10,Rr:10}],
  [E_[17]+.9,{Lh:88,Rh:88,hp:20,La:32,Ra:32,tp:8}],[S[19]+.2,{Lh:88,Rh:88,hp:16,La:32,Ra:32,tp:8}],[W(19,9),{Lh:88,Rh:88,hp:-32,La:20,Ra:20}],[S[22]-.3,{Lh:88,Rh:88,hp:-30,La:20,Ra:20}],[S[22]+.5,{Lh:88,Rh:88,hp:-6,hr:10,La:20,Ra:100,Rr:-4}],[E_[22],{Lh:88,Rh:88,hp:-6,hr:-8,La:20,Ra:118,Rr:-4}],
  [S[23],{Ra:40}],[S[23]+.6,{Ra:155,Rr:18,hp:-6}],[W(23,6)-.1,{Ra:100,La:80}],[E_[23],{Ra:95,La:80}],[S[24]+.2,{Ra:170,La:20,Rr:10}],[dropT-.15,{Ra:170,La:20,Rr:10}],[dropT+.25,{Ra:35,Rr:30,La:35,Lr:30}],[S[26],{hp:-30,La:20,Ra:20}],[E_[26],{hp:-34,La:10,Ra:10}],
  [S[27]+.3,{La:95,Ra:88,Lr:-18,Rr:-14,hp:18}],[W(27,4),{La:92,Ra:92,Lr:-20,Rr:-18,hp:18}],[W(27,8),{La:20,Ra:92,Rr:12,hp:0}],[mitT+.1,{La:20,Ra:92,Rr:12,hp:10}],[mitT+.6,{La:10,Ra:80,Rr:34,hp:22}],[S[28]+.3,{hp:-36,Ra:12,La:12}],[reachT,{hp:-36}],[S[32]-.2,{hp:-48,La:30,Ra:30,Lr:20,Rr:20}],
  [S[32]+.4,{hp:-20}],[E_[32]-1.1,{hp:-36}],[E_[32]-.6,{hp:-52,La:110,Ra:110,Lr:12,Rr:12}],[dadLand,{hp:-26,La:88,Ra:88,Lr:10,Rr:10}],[dadLand+.16,{hp:6,La:58,Ra:58,Lr:10,Rr:10,tp:10}],[dadLand+.5,{hp:-4,La:78,Ra:78,Lr:10,Rr:10}],[S[34]-.05,{hp:-4,La:78,Ra:78,Lr:10,Rr:10}],[S[34]+.6,{hp:-36}],[W(34,10)-.25,{hp:-34}],[W(34,10),{hp:-36,Ra:128,Rr:8,tp:-4}],[E_[35],{hp:-36,Ra:120,Rr:8}],
  [S[36],{hp:-30}],[S[37]+.25,{hp:10}],[W(37,5),{tp:58,hp:14,Ra:78,Lh:-20,Rh:22}],[W(37,6)+.35,{hp:-10,Ra:80}],[W(37,11),{hp:-30,Ra:95,La:20}],[W(37,13),{hp:-14,Ra:74,tp:12}],[E_[37]+.1,{hp:-12,Ra:70,tp:12}],[S[38]+.4,{hp:-34,Ra:40}],[S[38]+1.4,{hp:-20,Ra:165,Rr:20}],[DUR,{hp:-20,Ra:160,Rr:26}]],
 face:[[0,"bigHappy"],[W(0,3)+.05,"scream"],[S[1],"worried"],[S[9],"deadpan"],[S[10],"neutralTalk"],[E_[10]-.3,"deadpan"],[S[11],"happyArcs"],[jumpT,"laugh"],[E_[13],"happyArcs"],[S[14],"blank"],[slip,"worried"],[fallT,"scream"],[E_[17],"worried"],[W(19,9),"worried"],[W(19,12),"mouthSmall"],[S[22]-.2,"blank"],[W(22,4),"smug"],[S[23],"bigHappy"],[S[26],"mouthSmall"],[S[27],"smug"],[mitT+.3,"blank"],[S[28]+.4,"smug"],[allT,"bigHappy"],[S[32]-.1,"scream"],[dadLand,"laugh"],[S[34]+.15,"angryFrown"],[W(34,10),"angryTalk"],[S[36],"worried"],[W(37,11),"happyArcs"],[S[38],"laugh"]],
 talk:t=>t>=S[9]&&t<E_[10]||t>=S[22]&&t<E_[23]||t>=W(33,0)&&t<E_[33]||t>=W(34,10)&&t<E_[34]||t>=S[27]&&t<E_[27],
 look:t=>t>S[27]&&t<mitT?[.0,.05]:t>S[22]&&t<E_[22]?[Math.sin((t-S[22])*2.4)*.04,-.03]:undefined});
// red mittens
const mitM=new THREE.MeshStandardMaterial({color:"#d3252b",roughness:1}),mits={};for(const s of["L","R"]){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.BoxGeometry(1.1,.5,1.1),mitM),c=new THREE.Mesh(new THREE.BoxGeometry(1.14,.16,1.14),new THREE.MeshStandardMaterial({color:"#f6f0e4",roughness:1}));a.position.y=.24;c.position.y=.54;a.castShadow=true;g.add(a,c);kid.anchor[s].add(g);mits[s]=g;}
const dad=actor("dad",{pos:[[0,-20,0,-10,0],[S[11]-.1,ladX,8,ladZ,180],[W(11,7),ladX,20.5,ladZ,180,0,0,"l"],[W(11,9),ladX,23.6,ladZ,180],[S[12]+.02,ladX,23.6,ladZ,180],[W(12,2)+.22,ladX,3.2,ladZ,180],[W(12,2)+.5,-16.2,0,-9,180],[jumpT,-16.2,0,-8.9,180],[S[13]-.25,-16.2,0,-8.9,180],[E_[13]+.1,-16.2,0,-8.9,-180],
   [S[14]+.1,ladX,7,ladZ,-180],[slip,ladX,21.5,ladZ,-180],[slip+.12,ladX,21.1,ladZ,-180],[fallT,ladX,21.1,ladZ+.2,-180,-6],[grabT,-14.2,12.4,-9.6,-210,-96,0,"in"],[DUR,-14.2,12.4,-9.6,-210,-96]],ride:true,nowalk:t=>t>S[11]-1,
  pose:[[S[11]-.1,{La:150,Ra:150}],...Array.from({length:7},(_,i)=>[S[11]+.25+i*.33,i%2?{La:165,Ra:110,Lh:12,Rh:62,hp:-20}:{La:110,Ra:165,Lh:62,Rh:12,hp:-20}]),[W(11,9)+.3,{La:150,Ra:120,hp:-20}],[S[12]+.2,{La:150,Ra:170,Rr:22,hp:-20}],[W(12,2),{La:150,Ra:150}],[jumpT,{La:85,Ra:85,Lr:22,Rr:22,hp:-10}],[jumpT+.72,{La:58,Ra:58,Lr:4,Rr:4,hp:-16}],[E_[13],{La:58,Ra:58,Lr:4,Rr:4,hp:-16}],
   [S[14]+.2,{La:165,Ra:110,Lh:12,Rh:62}],[S[14]+.7,{La:110,Ra:165,Lh:62,Rh:12}],[S[14]+1.2,{La:165,Ra:110,Lh:12,Rh:62}],[S[14]+1.7,{La:110,Ra:165,Lh:62,Rh:12}],[S[14]+2.2,{La:165,Ra:110,Lh:12,Rh:62}],[slip-.1,{La:155,Ra:165,Lh:40,Rh:10}],[slip+.1,{La:170,Ra:100,Rr:30,Lh:-10,Rh:-30,hp:20}],[fallT,{La:170,Ra:150,Rr:60,Lr:30,Lh:20,Rh:-20}],[fallT+.4,{La:120,Ra:150,Lr:60,Rr:60,Lh:60,Rh:20}],[grabT,{La:70,Ra:70,Lr:60,Rr:60,Lh:70,Rh:50}]],
  face:[[0,"neutralTalk"],[W(12,9),"bigHappy"],[catchT,"happyArcs"],[S[14],"blank"],[slip,"scream"]],talk:t=>t>=W(12,16)&&t<E_[12],vis:[[0,false],[S[11]-.1,true],[grabT+.02,false]]});
// dad and baker while the giant has them, and on the way down
const riders=[];
const dad2=actor("dad2",{def:"dad",pos:[[0,0,0,0]],face:[[0,"worried"],[S[21]+1.6,"bigHappy"],[S[29],"worried"],[allT,"scream"],[dadLand,"bigHappy"],[S[34],"worried"],[S[36],"blank"],[S[38],"laugh"]],vis:[[0,false],[grabT+.02,true]],noblob:t=>t<dadLand,
  pose:[[grabT,{La:70,Ra:70,Lr:60,Rr:60,Lh:70,Rh:50}],[S[19],{Lh:80,Rh:80,La:20,Ra:20}],[S[21]+1.4,{Lh:80,Rh:80,La:20,Ra:20}],...Array.from({length:9},(_,i)=>[S[21]+1.8+i*.3,{Lh:80,Rh:80,La:20,Ra:165,Rr:i%2?45:5}]),[allT,{Lh:80,Rh:80,La:20,Ra:20}],[dadRel+.3,{La:150,Ra:150,Lr:50,Rr:50,Lh:40,Rh:-20}],[dadRel+1.6,{La:120,Ra:170,Lr:70,Rr:50,Lh:-20,Rh:40}],[dadLand-.3,{La:120,Ra:120,Lr:50,Rr:50,Lh:50,Rh:50}],[dadLand+.1,{La:60,Ra:60,Lr:30,Rr:30,Lh:60,Rh:60}],[S[34]-.05,{La:60,Ra:60,Lr:30,Rr:30,Lh:60,Rh:60}],[S[34]+.5,{hp:-36}],[E_[36],{hp:-32}],[S[38],{hp:-20,La:160,Ra:160,Lr:20,Rr:20}],[DUR,{hp:-20,La:150,Ra:160,Lr:25,Rr:20}]]});
const trip=W(8,5);
const st=world.stall,sv=(x,z)=>V(x,0,z).applyAxisAngle(V(0,1,0),st.ry).add(st.p);const bk0=sv(0,-2.2),bk1=sv(5.6,2.4),bkG=sv(5.9,5);
const baker=actor("baker",{pos:[[0,bk0.x,0,bk0.z,st.ry/D],[S[8]-.2,bk0.x,0,bk0.z,st.ry/D],[S[8]+.1,bk0.x,0,bk0.z,st.ry/D+90],[S[8]+.75,bk1.x-1,0,bk1.z-4,st.ry/D+50],[trip-.05,bk1.x,0,bk1.z,st.ry/D,],[trip+.38,bkG.x,.45,bkG.z,st.ry/D,84,0,"in"],[DUR,bkG.x,.45,bkG.z,st.ry/D,84]],holdArms:t=>t>S[8]-.4,
  pose:[[0,{}],[S[7]+.2,{Ra:70,La:70}],[S[7]+.8,{Ra:85,La:60,hp:16}],[S[7]+1.4,{Ra:60,La:85,hp:16}],[S[8]-.4,{Ra:72,La:72}],[trip-.05,{Ra:72,La:72}],[trip+.15,{Ra:130,La:130,Lr:30,Rr:30,Lh:40,Rh:-40}],[trip+.38,{Ra:165,La:165,Lr:25,Rr:25,Lh:10,Rh:-10,hp:-30}]],
  face:[[0,"happyArcs"],[S[8]+.2,"bigHappy"],[trip,"scream"]],vis:[[0,true],[S[9]-.25,false]]});
const baker2=actor("baker2",{def:"baker",pos:[[0,0,0,0]],face:[[0,"deadpan"],[allT,"scream"],[S[34],"laugh"]],vis:[[0,false],[S[9]-.25,true]],noblob:t=>t<S[33]-1,pose:[[S[9],{La:150,Ra:150,Lh:30,Rh:-20}],[S[18],{Lh:80,Rh:80,La:30,Ra:30}],[allT,{Lh:80,Rh:80,La:30,Ra:30}],[allT+.4,{La:150,Ra:150,Lr:50,Rr:50,Lh:30,Rh:-30}],[S[33],{La:150,Ra:150,Lr:50,Rr:50}],[S[34]+1,{La:20,Ra:20,hp:-30}],[S[38],{La:160,Ra:160,Lr:20,Rr:20}]]});
for(const b of[baker,baker2]){const h=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:"#f8f5ee",roughness:.95});const c=new THREE.Mesh(new THREE.CylinderGeometry(.66,.64,.6,24),m);c.position.y=1.25;h.add(c);for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),m);s.position.set(Math.cos(i*1.047)*.38,1.72,Math.sin(i*1.047)*.38);h.add(s);}const s=new THREE.Mesh(new THREE.SphereGeometry(.5,16,12),m);s.position.y=1.9;h.add(s);h.traverse(o=>o.castShadow=true);b.av.head.add(h);}
// townsfolk: [id,x,z,yaw,prop,hold side]
const away={lady:[15,-1],man:[-19,21],mayor:[-20,14],granny:[18,15],post:[-22,4],girl:[6,-10],fisher:[2,-9]};const cheer=(o)=>[...Array.from({length:22},(_,i)=>[S[38]+.2+i*.26,{La:i%2?172:140,Ra:i%2?140:172,Lr:20,Rr:20,hp:-16}])];
const folk=[["lady",13,1.6,0],["man",-13,18.5,25],["mayor",-13.5,10.5,45],["granny",13,15,-35],["post",-19,2,60],["girl",4,-7,5],["fisher",-5,3,10]];
for(const[i,[id,x,z,yaw]]of folk.entries()){const w=hash01(i,3);
  const up=id==="lady"?[[0,{Ra:70}],[W(2,2)-.1,{Ra:80,hp:8}],[W(2,2)+.3,{Ra:50,Rr:30,La:50,Lr:30,hp:30}],[E_[2],{Ra:140,La:140,Lr:20,Rr:20,hp:-34}],[E_[2]+1,{Ra:50}]]:id==="man"?[[0,{}],[W(3,1)-.15,{}],[W(3,2)+.1,{Ra:165,Rr:20,hp:-28}],[E_[3],{Ra:170,La:170,Rr:24,Lr:20,hp:-36}],[E_[3]+.8,{Ra:30}]]:[[0,{Ra:20}]];
  actor(id,{pos:[[0,x,0,z,yaw],[S[5]-.2,x,0,z,yaw],[S[6]+1,x+1.5*Math.sin(i*2),0,z+1.2*Math.cos(i*3),yaw+20],[S[23]-.3,x,0,z,yaw],[S[32]-.5,x,0,z,yaw],[S[32]+.6,away[id][0],0,away[id][1],yaw],[S[34],away[id][0],0,away[id][1],yaw],[S[38]+.1,away[id][0],0,away[id][1],yaw],[S[38]+2.2,x,0,z,yaw]],sc:id==="girl"?.82:1,
   pose:[...up,[S[5]-.2,{Ra:50}],[S[5]+.6+w*.5,{Ra:86,Rr:6,hp:6}],[S[6]+1.2,{Ra:78,Rr:10,La:20}],[S[23]-.1,{Ra:60,La:70}],[W(23,6),{Ra:92,La:92,Lr:-12,Rr:-12,hp:14}],[E_[23]+.2,{Ra:88,La:80}],[S[24]+.6,{Ra:128,La:128,Lr:12,Rr:12}],[dropT-.1+w*.1,{Ra:128,La:128,Lr:12,Rr:12}],[dropT+.22+w*.1,{Ra:58,La:58,Lr:42,Rr:42,hp:10}],[S[26],{Ra:110,La:110,Lr:40,Rr:40,hp:-34}],[E_[26],{Ra:20,La:20,hp:-34}],[reachT,{hp:-34}],[allT+.5,{Ra:160,La:160,Lr:16,Rr:16,hp:-30}],[S[34],{Ra:150,La:150,Lr:16,Rr:16,hp:-20}],[S[34]+.7,{hp:-36}],[S[38]-.1,{hp:-30}],...cheer()],
   face:[[0,"blank"],...(id==="lady"?[[W(2,2),"scream"],[S[4],"worried"]]:[]),...(id==="man"?[[W(3,1),"scream"],[S[4],"worried"]]:[]),[S[5],["happyArcs","neutralTalk","smug"][i%3]],[S[23],"bigHappy"],[dropT,"laugh"],[S[26],["hollowShock","nervous","mouthSmall"][i%3]],[allT,"scream"],[S[34]+.3,"nervous"],[S[36],"blank"],[S[38],i%2?"laugh":"bigHappy"]]});}

// ---- the giant
const G=new Giant();scene.add(G.root);
const HX=-Math.PI/2; // palm up
const rest=i=>[i?27:-27,68,-44],RE=[.25,0,0];
// hand keys: [t, x,y,z, ex,ey,ez, curl, spread]
const hk=[[],[]];const H=(i,t,p,e,c,sp=0,ez)=>hk[i].push([t,[...p,...e,c,sp],ez]);
const grabAt=(i,t,x,y,z,o={})=>{const e=[o.ex??.12,o.ey??(i?-.25:.25),0];H(i,t-(o.pre??.85),[x+(i?8:-8),62,z-26],[.3,0,0],.15,.5);H(i,t-.2,[x,y+18.5,z-2.5],e,.06,.9,"in");H(i,t+.14,[x,y+13.2,z-1],e,1.02,0);H(i,t+.3,[x,y+13.6,z-1],e,1.06,0);H(i,t+(o.up??1.0),[x+(i?12:-12),70,z-34],[.3,0,0],1.0,0);};
H(1,0,[9,52,-8],[.3,0,0],.2,.6);grabAt(1,W(0,8)+.05,3.4,0,15,{pre:.9,up:1.1});H(1,S[1]+2.2,rest(1),RE,.5);
grabAt(1,W(2,5)+.05,13.4,0,8,{pre:.8});H(1,S[3]+1.1,rest(1),RE,.5);
H(0,0,rest(0),RE,.35);H(0,S[2]+.3,rest(0),RE,.35);grabAt(0,W(3,6),-9.6,8,16,{pre:.9});H(0,S[4]+.6,rest(0),RE,.5);
H(1,W(4,8)-1.1,rest(1),RE,.3);grabAt(1,W(4,13)-.1,1,0,24,{pre:.8});H(1,S[5]+1.6,rest(1),RE,.45);
H(1,trip-.5,rest(1),RE,.3);grabAt(1,trip+.72,bkG.x-.4,0,bkG.z,{pre:.85,up:.95});H(1,S[10]+1,rest(1),RE,.6);
// dad: scooped from the side, palm up
H(1,fallT-.5,rest(1),RE,.4);H(1,fallT+.35,[12,24,-12],[HX,-1.45,0],.2,.4,"out");H(1,grabT-.1,[-3.5,10.4,-10],[HX,-1.5,0],.15,.3);H(1,grabT+.12,[-3.5,10.2,-10],[HX,-1.5,0],.6,0);H(1,grabT+.35,[-3.5,11,-10],[HX,-1.5,0],.8,0);H(1,E_[17]+.35,[6,54,-22],[HX,-1.0,0],.75,0);
const hold=i=>[i?15:-15,91,-27],HE=i=>[HX+.1,i?-.32:.32,0];
H(0,fallT+.4,rest(0),RE,.5);H(0,E_[17]+.6,hold(0),HE(0),.55);H(1,S[18]+1.2,hold(1),HE(1),.55);
H(0,S[21],hold(0),HE(0),.5);H(1,S[21],hold(1),HE(1),.5);H(0,S[22],[-14,94,-26],HE(0),.55);H(1,S[22],[14,94,-26],HE(1),.55);H(0,dropT+.5,hold(0),HE(0),.55);H(1,dropT+.5,hold(1),HE(1),.55);
// frenzy
{const gs=[[1,8,12],[0,-10,9],[1,2,4],[0,-4,15],[1,12,3]];const t0=S[26]-.1,dt=(E_[26]-t0-1.1)/gs.length;gs.forEach(([i,x,z],k)=>{const t=t0+.55+k*dt;H(i,t-.5,[x+(i?10:-10),58,z-26],[.2,0,0],.55);H(i,t-.05,[x,17.5,z-2],[.12,0,0],.35,.6,"in");H(i,t+.16,[x,14.2,z-1],[.12,0,0],.85);H(i,t+.62,[x+(i?12:-12),62,z-34],[.1,0,0],.75);});}
H(0,E_[26]+.5,hold(0),HE(0),.5,.3);H(1,E_[26]+.5,hold(1),HE(1),.5,.3);
H(0,W(28,5),hold(0),HE(0),.5,.3);H(1,W(28,5),hold(1),HE(1),.5,.3);H(0,W(28,8),[-10,104,-30],HE(0),.5,.3);H(1,W(28,8),[10,104,-30],HE(1),.5,.3);H(0,S[29]+.4,[-12,98,-28],HE(0),.5,.3);H(1,S[29]+.4,[12,98,-28],HE(1),.5,.3);
// the reach: palms turn over, everything goes
H(0,reachT-.1,[-12,96,-26],HE(0),.45,.3);H(1,reachT-.1,[12,94,-24],HE(1),.42,.3);H(0,allT+.35,[-20,92,-20],[HX+.75,.5,.5],.05,1);H(1,allT+.35,[13,82,-10],[HX+.95,-.2,-.3],.0,1);
H(1,allT+1.6,[22,64,-14],[.1,0,0],.05,1);H(0,allT+1.8,[-26,72,-26],[.2,0,0],.15,.8);H(1,dadLand-.4,[22,60,-16],[.1,0,0],.1,.9);
H(1,S[34]-.1,[18,56,-18],[.1,0,0],.1,.8);H(0,S[34]-.2,rest(0),RE,.3);H(1,S[34]+1.2,[-4.5,25.5,-1.5],[.28,-.2,0],.12,.9);H(1,W(34,10)-.05,[-4.8,23.6,-1],[.3,-.2,0],.2,.9);H(1,W(34,10)+.2,[-4,27.5,-3.5],[.1,-.2,0],.05,1);H(1,E_[35],[-4,28.5,-4.5],[.05,-.2,0],.15,.7);H(0,E_[35],rest(0),RE,.3);
H(0,S[36]+.9,[-13,90,-28],HE(0),.1,.6);H(1,S[36]+1,[13,90,-28],HE(1),.1,.6);H(0,E_[36],[-13,86,-26],HE(0),.2,.4);H(1,E_[36],[13,86,-26],HE(1),.2,.4);H(0,S[37]+1.5,rest(0),RE,.4);H(1,S[37]+.6,[14,80,-26],HE(1),.2,.4);H(1,W(37,11),[1.2,1.9,-15.2],[HX+.03,-.03,0],.06,.4);H(1,E_[37]+.45,[1.2,1.9,-15.2],[HX+.03,-.03,0],.06,.4);H(1,S[38]+1.1,[16,104,-34],[2.75,.2,.1],.12,.9);H(1,S[38]+2,[18,110,-34],[2.85,.2,-.25],.1,1);H(1,S[38]+2.6,[18,110,-34],[2.85,.2,.2],.1,1);H(1,S[38]+3.2,[18,110,-34],[2.85,.2,-.25],.1,1);H(0,S[39]-.3,rest(0),RE,.4);H(1,S[39]-.3,rest(1),RE,.4);
H(0,W(39,4),[-44,92,-30],[1.6,0,.6],.0,1);H(1,W(39,4),[44,104,-34],[1.9,0,-.6],.0,1);H(0,E_[39],[-50,70,-10],[1.2,0,.6],.0,1);H(1,E_[39],[36,120,-20],[1.9,0,-.4],.0,1);H(0,S[40]+1,[-30,118,-30],[2.4,0,.4],.1,1);H(1,S[40]+1,[30,120,-30],[2.4,0,-.4],.1,1);
hk.forEach(k=>{k.sort((a,b)=>a[0]-b[0]);});
const hT=hk.map(tr);
const headNow=V(0,130,-50);
const look=tr([[0,[3,0,16]],[E_[0]+.3,[3,0,16]],[S[1]+1.4,[6,40,60]],[W(1,10),[10,90,40]],[W(1,14),[0,0,20]],[S[2],[13,0,8]],[E_[2],[13,10,6]],[S[3]+.3,[-9,8,16]],[E_[3],[-9,10,16]],[S[4]+.6,[-2,0,10]],[S[5]+1,[0,0,20]],[S[8],[20,0,-4]],[E_[9],[20,0,-4]],[S[11],[-16,20,-14]],[S[14],[0,10,10]],[fallT,[-14,16,-10]],[E_[17],[10,60,-14]],[S[18]+1.4,[-8,60,10]],[S[20],[-15,80,-10]],[S[20]+1.6,[15,80,-10]],[S[22],[0,80,10]],[S[23],[0,20,30]],[dropT+.4,[0,0,10]],[E_[26],[0,40,0]],[S[27],[0,20,20]],[S[28]+.2,[1,0,14]],[W(28,4),[1,0,14]],[W(28,6)+.1,[-12,92,-18]],[W(28,8)+.2,[12,92,-18]],[S[29]+.5,[1,0,14]],[allT+.3,[1,0,14]],[allT+1.2,[0,40,0]],[dadLand,[-9,0,2]],[S[35]-.1,[-9,0,2]],[S[35]+.8,[-3,64,48]],[S[36],[-5,76,24]],[S[36]+1,[-12,86,-18]],[S[36]+2,[12,86,-18]],[S[37]+.5,[10,40,0]],[W(37,11),[0,3,10]],[E_[37],[0,3,10]],[S[38]+1,[4,60,60]],[S[39]-.2,[0,10,60]],[E_[39],[40,0,40]],[S[40]+.2,[10,120,40]],[S[40]+.9,[0,330,-20]]]);
const lid=tr([[0,.12],[S[1]+1,.45],[W(1,13),.35],[S[2],.1],[S[11],.5],[fallT,.1],[S[18],.5],[S[20],.55],[S[24],.5],[dropT+.3,-.12],[E_[26],-.05],[S[28],.12],[W(28,6),.05],[S[29]+.4,-.08],[allT+.3,-.16],[dadLand,.1],[S[34],.3],[W(34,10)+.2,.0],[S[35]+.5,.35],[S[36]+1,.55],[E_[36],.6],[W(37,13),.2],[S[38],.35],[S[39]-.2,.3],[S[39]+.3,-.15],[DUR,-.2]]);
const brow=tr([[0,-.5],[S[1]+1,-.2],[S[2],-.5],[S[18],-.1],[dropT,-.2],[dropT+.4,.5],[S[28],.1],[S[29]+.3,.7],[allT+.2,1],[S[34]-.3,.5],[S[34]+.3,-.7],[W(34,10)+.3,.6],[S[36]+1,1.15],[E_[36],1.2],[W(37,13),.6],[S[38],.35],[S[39],.4],[S[39]+.4,1],[DUR,1.2]]); // + = sad/pleading, - = stern
const jaw=tr([[0,.0],[W(0,7),.18],[E_[0],.0],[S[8]+.5,0],[trip+.3,.15],[S[9]+.5,0],[dropT,0],[dropT+.4,.4],[E_[26],.25],[S[27],.04],[S[28],.05],[S[29],.1],[allT,.25],[allT+.4,.5],[dadLand,.15],[S[34]+.3,.0],[S[36],.06],[W(37,13),.12],[S[38],.2],[S[39],.1],[S[39]+.4,.5],[S[40],.3],[S[40]+1,.55]]);
const extraB=tr([[0,0],[S[36],0],[S[36]+1,.28],[E_[36],.3],[S[37]+1,0],[S[39]-.2,0],[W(39,4),-.15],[E_[39],.35],[S[40]+.8,-.45]]);
const tripR=tr([[S[39]+.1,[0,0]],[W(39,4)-.15,[0,.06]],[W(39,4)+.3,[.16,-.3]],[E_[39]+.05,[.2,.34]],[S[40]+.75,[0,.02]]]);
function giantState(t){const hs=[0,1].map(i=>{const k=hT[i](t),f=.5+.5*Math.sin(t*.8+i);return{p:V(k[0]+Math.sin(t*.9+i*2)*.5,k[1]+Math.sin(t*1.1+i)*.5,k[2]),e:[k[3],k[4],k[5]],c:k[6]+f*.03,sp:k[7]};});
  const low=Math.min(hs[0].p.y,hs[1].p.y),hi=sm((74-low)/58);const br=Math.sin(t*1.25)*.5;G.hip.y=74-34*hi+br*.6;
  const yaw=cl((hs[1].p.y<hs[0].p.y?hs[1].p.x-20:hs[0].p.x+20)*-.006*hi,-.3,.3)*-1;
  return{t,bend:.34+.82*hi+extraB(t)+br*.008,yaw,sway:Math.sin(t*.55)*1.2,look:V(...look(t)),hands:hs,lid:Math.max(lid(t),((t*10+3)%47)<1.6?1:-9)>.9?1:lid(t),brow:brow(t),jaw:jaw(t)+br*.015,knee:hi*26,roll:0};}
// the bigger one: same hand sculpt, seven times the size, dark against the sky
const BH=makeHand(false);BH.scale.setScalar(8.5);BH.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;if(o.isSkinnedMesh)o.material=mottled({color:"#a9b6d2",roughness:.9,vertexColors:true,fog:false},.5,.5,"0.5,0.5,0.6");else o.material=mottled({color:"#8e97b4",emissive:"#1b2542",roughness:.55,fog:false},.3,1.5,"0.5,0.5,0.6");}});scene.add(BH);const sleeveB=new THREE.Mesh(new THREE.CylinderGeometry(46,34,420,40,12,false),mottled({color:"#39435f",emissive:"#0a1022",roughness:1,fog:false,side:THREE.DoubleSide},.5,.05));sleeveB.position.y=5*8.5-14+210;{const g=new THREE.Group();g.add(sleeveB);scene.add(g);BH.sl=g;}
const bhT=tr([[S[40]-.3,[4,520,-84,.3]],[S[40]+.2,[4,470,-84,.3]],[W(40,4),[4,396,-92,.06]],[E_[40]+.1,[2,346,-92,.3]],[DUR,[2,330,-92,.55]]]);

// ---- props with a life: held -> dropped -> grabbed
const items=[],strs=[];const wp=new THREE.Vector3(),wq=new THREE.Quaternion();
const evalActors=t=>{for(const k in actors)actors[k].eval(t);};
const anchorPos=(a,s,t,off=V(0,-.5,.2))=>{a.eval(t);a.av.root.updateMatrixWorld(true);return a.anchor[s].localToWorld(off.clone());};
const headPos=(a,t)=>{a.eval(t);a.av.root.updateMatrixWorld(true);return a.av.head.localToWorld(V(0,1.15,0));};
function item(mk,o){const ob=mk();if(o.sc)ob.scale.setScalar(o.sc);scene.add(ob);const it={ob,o};if(o.drop!=null){it.p0=o.head?headPos(actors[o.who],o.drop):o.from?V(...o.from):anchorPos(actors[o.who],o.side||"R",o.drop);}items.push(it);return it;}
const G0=30;
function runItem(it,t){const{ob,o}=it;const vis=t>=(o.t0??-1)&&t<(o.t1??1e9);ob.visible=vis;if(!vis)return;
  if(o.drop!=null&&t>=o.drop){const g=o.g||G0,T=t-o.drop,gy=(o.rest??.35),h=it.p0.y-gy,v0=o.vy||0;const tf=(v0+Math.sqrt(v0*v0+2*g*h))/g;const dx=(o.to?.[0]??it.p0.x)-it.p0.x,dz=(o.to?.[1]??it.p0.z)-it.p0.z;let y,k=cl(T/tf);
    if(T<tf)y=it.p0.y+v0*T-.5*g*T*T;else{const T2=T-tf,vb=g*tf*(o.bounce??.22),tb=2*vb/g;y=T2<tb?gy+vb*T2-.5*g*T2*T2:gy;k=1+.12*sm(T2/Math.max(tb,.1));}
    ob.position.set(it.p0.x+dx*k,y,it.p0.z+dz*k);const sp=o.spin??[3,1,2],q=Math.min(T,tf*1.15);ob.rotation.set((o.r0?.[0]||0)+sp[0]*q,(o.r0?.[1]||0)+sp[1]*q,(o.r0?.[2]||0)+sp[2]*q);
    if(o.grab!=null&&t>=o.grab){const h=G.hand[o.h],s=sm((t-o.grab)/.25);const tg=h.localToWorld(V(0,-13.5,4.2));ob.position.lerp(tg,s);}
  }else if(o.from&&!o.who){ob.position.set(...o.from);ob.rotation.set(0,0,0);if(o.r0)ob.rotation.set(...o.r0);}
  else if(o.head){const a=actors[o.who];ob.position.copy(a.av.head.localToWorld(V(0,1.12,0)));a.av.head.getWorldQuaternion(ob.quaternion);}
  else if(o.fix){ob.position.set(...o.fix);if(o.r0)ob.rotation.set(...o.r0);}
  else{const a=actors[o.who],an=a.anchor[o.side||"R"];ob.position.copy(an.localToWorld(V(...(o.off||[0,-.5,.2]))));an.getWorldQuaternion(ob.quaternion);if(o.hr){ob.quaternion.multiply(wq.setFromEuler(new THREE.Euler(...o.hr)));}}}
// hook: ice cream
item(P.cone,{who:"kid",off:[0,-.3,.55],hr:[1.25,0,0],drop:W(0,3)-.05,vy:5,to:[3.4,17],spin:[2.6,.4,.5],grab:W(0,8)+.1,h:1,t1:W(0,8)+.6,rest:.5,sc:1.0});
item(P.spoon,{who:"lady",off:[0,-.5,.2],hr:[1.3,0,0],drop:W(2,2)-.05,to:[13.4,8.3],spin:[5,1,0],grab:W(2,5)+.1,h:1,t1:W(2,5)+.6,rest:.15,bounce:.35,sc:1.3});
item(()=>P.hat("#7c3d33"),{who:"man",head:true,drop:W(3,0)+.1,vy:16,g:13,to:[-8.5,15],spin:[.9,5,.6],grab:W(3,6)+.05,h:0,t1:W(3,6)+.5});
item(P.coin,{from:[1.4,4.2,22],drop:S[4]+.05,to:[1,24],spin:[9,0,0],rest:.36,bounce:.3,grab:W(4,13)-.02,h:1,t0:S[4]-.3,t1:W(4,13)+.3,sc:1.15});
// strings act: everybody's thing is tied on (S5..S24), dropped at S24
const tied=[["lady",()=>P.teapot("#4f8fae"),"R",.95],["man",()=>P.hat("#7c3d33"),"head"],["mayor",()=>P.hat("#2c2430"),"head"],["granny",()=>P.teapot("#c9652e"),"R",.95],["post",()=>P.book("#3f6b5a"),"R",1],["girl",P.ball,"R",1],["fisher",()=>P.cup("#e8e2d2"),"R",1.5],["lady",()=>P.cup("#c8453a"),"L",1.4],["granny",()=>P.umbrella("#8a3a5a"),"L",1],["mayor",()=>P.cup("#e6b23a"),"R",1.4],["post",()=>P.teapot("#5f9a5c"),"L",.9],["fisher",P.pan,"L",.9],["girl",()=>P.cup("#7f9cc0"),"L",1.4],["man",()=>P.book("#31506e"),"R",1]];
const grabs=[];{const t0=S[26]-.1,dt=(E_[26]-t0-1.1)/5;for(let k=0;k<5;k++)grabs.push([t0+.55+k*dt+.12,[1,0,1,0,1][k],[[8,12],[-10,9],[2,4],[-4,15],[12,3]][k]]);}
const near=(x,z)=>{let b=grabs[0],d=1e9;for(const g of grabs){const e=Math.hypot(g[2][0]-x,g[2][1]-z);if(e<d){d=e;b=g;}}return b;};
tied.forEach(([who,mk,side,sc],i)=>{const a=actors[who],p=a.pos(dropT),ang=i*2.1,to=[p[0]+Math.sin(p[3]*D)*1.8+Math.cos(ang)*1.2,p[2]+Math.cos(p[3]*D)*2.2+Math.sin(ang)*.9];const g=near(...to);
  const o={who,sc,t0:who==="man"&&side==="head"||who==="lady"?S[5]-.3:-1,drop:dropT+.02+(i%5)*.035,to,spin:[2+(i%3),(i%4)-1.5,1+(i%2)],grab:g[0],h:g[1],t1:g[0]+.35,rest:.6,off:[0,-.75,.25],hr:[1.35,0,0]};if(side==="head"){o.head=true;o.vy=6;}else o.side=side;const it=item(mk,o);
  const s=new Str(scene,.055);strs.push(t=>{s.m.visible=t>=S[5]-.2&&t<W(23,6)+.1+(i%3)*.45;if(!s.m.visible)return;const A=side==="head"?a.av.lean.localToWorld(V(.9,3.9,.52)):a.av.lean.localToWorld(V(side==="R"?-.7:.7,2.35,.55));s.set(A,it.ob.position,side==="head"?.5:.9);});});
// rain of other things thrown in the air by the crowd
const fl=[()=>P.teapot("#d8b04a"),()=>P.teapot("#b9605a"),()=>P.teapot("#8fb0a4"),()=>P.teapot("#f0e4cc"),()=>P.cup("#4f8fae"),()=>P.hat("#5d6a52"),P.pan,()=>P.chair(),()=>P.teapot("#7c3d33"),()=>P.book("#d99a2e"),P.ball,()=>P.teapot("#46566a"),()=>P.cup("#e87aa0"),()=>P.chair("#5f8a8a"),()=>P.teapot("#e6b23a"),()=>P.umbrella("#2f6fae")];
fl.forEach((mk,i)=>{const a=i*2.39996,r=4.5+Math.sqrt(i)*3.2,x=Math.cos(a)*r,z=8+Math.sin(a)*r*.75,g=near(x,z);item(mk,{from:[x*.9,7+hash01(i,8)*8,z],to:[x,z],drop:dropT+.05+i*.09,vy:4,spin:[2+hash01(i,1)*3,1,2*hash01(i,2)],grab:g[0],h:g[1],t0:dropT+.05+i*.09,t1:g[0]+.35,rest:.75});});
const pianoT=W(25,-2);item(P.piano,{from:[-11,19,12.5],drop:pianoT-.05,g:60,to:[-11,16.5],spin:[.12,.25,0],r0:[0,.3,0],grab:grabs[1][0]+.05,h:0,t0:pianoT-.5,t1:grabs[1][0]+.4,rest:2.25,bounce:.1});
// buns on the stall, each with its string
const buns=[];for(let i=0;i<14;i++){const p=sv((i%7-3)*1.05,i<7?.55:-.45);const it=item(P.bun,{fix:[p.x,3.5,p.z]});buns.push(it);const s=new Str(scene,.035);const A=sv((i%7-3)*1.05,i<7?.55:-.45);strs.push(t=>{s.m.visible=t>S[4]&&t<S[23];const b=V(A.x,3.75,A.z),c=V(A.x,8.1,A.z);s.set(b,c,0);});}
const tray=item(()=>{const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(3.2,.14,1.8),new THREE.MeshStandardMaterial({color:"#8a5a34",roughness:.8}));m.castShadow=true;g.add(m);return g;},{who:"baker",off:[-.0,-.1,.55],t0:S[7],t1:S[9]-.2,drop:trip+.05,to:[bkG.x-2,bkG.z+5],vy:7,rest:.1,spin:[1.5,.6,0]});tray.o.tray=1;
for(let i=0;i<5;i++){const s=i;item(P.bun,{tb:i,from:[bk1.x+(i-2)*.6,3.9,bk1.z+1.2],drop:trip+.05,to:[bkG.x+(i-2)*1.7,bkG.z+3.5+((i*7)%4)],vy:9+i%3*2,spin:[3,0,2],rest:.4,t0:S[8]-.1,bounce:.4,t1:S[11]});}
{baker.eval(trip+.05);baker.av.root.updateMatrixWorld(true);const a=baker.anchor,c=a.L.localToWorld(V(0,0,.5)).add(a.R.localToWorld(V(0,0,.5))).multiplyScalar(.5);if(tray.p0)tray.p0=c.clone();for(const it of items)if(it.o.tb!=null)it.p0=c.clone().add(V((it.o.tb-2)*.55,.42,(it.o.tb%2-.5)*.6).applyAxisAngle(V(0,1,0),baker.av.root.rotation.y));}
// scissors
const sc=[["kid","R"],["lady","R"],["man","R"],["granny","R"],["girl","R"],["fisher","R"]].map(([w])=>{const it=item(P.scissors,{who:w,side:"L",off:[0,-.3,.2],hr:[2.6,0,0],t0:S[23]-.1,t1:dropT-.3,sc:.95});return it;});
// mitten
const mk=item(P.mitten,{who:"kid",off:[0,-.55,0],hr:[3.14,0,0],drop:mitT,g:9,to:[1.1,15],spin:[1.1,.9,.5],rest:.4,t0:W(27,4),bounce:.25,sc:.75});
// ---- what the hands hold, and the great fall
const slots=[[],[]],pileK=[()=>P.hat("#7c3d33"),P.spoon,()=>P.teapot("#4f8fae"),()=>P.cup(),()=>P.hat("#3c4f6b"),()=>P.book(),()=>P.umbrella(),P.ball,()=>P.chair(),()=>P.teapot("#c9652e"),P.spoon,()=>P.hat("#5d6a52"),P.pan,()=>P.cup("#c8453a")];
const falls=[];
for(const h of[0,1]){for(let i=0;i<26;i++){const big=i>=13,a=i*2.39996+h,r=big?3.3+hash01(i,h+5)*3.6:1+Math.sqrt(i)*1.05;const mkr=i===20&&h===0?P.piano:pileK[(i*3+h*5)%14],ob=mkr();const s=mkr===P.piano?1:1.5+hash01(i,h)*.7;ob.scale.setScalar(s);scene.add(ob);
   const loc=V(Math.cos(a)*r*.92,-8.6+Math.sin(a)*r*1.05,2.9+(big?1.6+hash01(i,9)*3.2:hash01(i,h+2)*1.5));slots[h].push({ob,loc,e:[hash01(i,1)*6,hash01(i,2)*6,hash01(i,3)*6],t0:big?grabs[(i+h)%5][0]+.3:E_[17],h,i});}}
const allSlots=[...slots[0],...slots[1]];
allSlots.forEach((s,i)=>{const k=hash01(i,31),a=hash01(i,32)*6.283,r=5+Math.sqrt(hash01(i,33))*17;s.rel=allT-.05+k*1.5+(s.i>12?0:.25);s.to=[Math.cos(a)*r+(s.h?3:-3),9+Math.sin(a)*r*.8];if(Math.hypot(s.to[0]+9,s.to[1]-2)<6)s.to[0]+=13;if(Math.hypot(s.to[0],s.to[1]-13)<4)s.to[0]+=8;s.sp=[1+hash01(i,4)*3,hash01(i,5)*2,1+hash01(i,6)*3];});
const clearLane=q=>{const[x,z]=q;if(x>-17&&x<6&&z>-3.5&&z<30)q[0]=x<-7?-17-Math.abs(x%5):7+Math.abs((x*3.7)%11);return q;};allSlots.forEach(s=>clearLane(s.to));
const handAt=(h,t)=>{const k=hT[h](t);const m=new THREE.Matrix4().compose(V(k[0],k[1],k[2]),new THREE.Quaternion().setFromEuler(new THREE.Euler(k[3],k[4],k[5],"YXZ")),V(1,1,1));return m;};
allSlots.forEach(s=>{s.p0=s.loc.clone().applyMatrix4(handAt(s.h,s.rel));const gy=.7;s.g=20+hash01(s.i,s.h+40)*6;s.tf=Math.sqrt(2*(s.p0.y-gy)/s.g);});
// more things than two hands could hold: fills the sky for the camera's dive
for(let i=0;i<54;i++){const ob=pileK[(i*5+2)%14]();ob.scale.setScalar(1.5+hash01(i,50)*.8);scene.add(ob);const a=hash01(i,51)*6.283,r=3+Math.sqrt(hash01(i,52))*20,h=i%2;const s={ob,h,i:99,extra:1,t0:1e9,rel:allT+.1+hash01(i,53)*2.1,to:[Math.cos(a)*r,8+Math.sin(a)*r*.8],sp:[1+hash01(i,54)*3,1,hash01(i,55)*3],g:20+hash01(i,56)*6,e:[i,i*2,i*3]};if(Math.hypot(s.to[0]+9,s.to[1]-2)<6)s.to[0]+=14;if(Math.hypot(s.to[0],s.to[1]-13)<4)s.to[0]+=9;s.p0=V((h?1:-1)*(8+hash01(i,57)*12),86+hash01(i,58)*8,-24+hash01(i,59)*12);s.tf=Math.sqrt(2*(s.p0.y-.7)/s.g);clearLane(s.to);allSlots.push(s);}
const clearT=S[38]-.4; // swept up before the last act
function runSlot(s,t){const{ob}=s;if(t<s.rel){ob.visible=!s.extra&&t>=s.t0;if(!ob.visible)return;const h=G.hand[s.h];ob.position.copy(h.localToWorld(s.loc.clone()));h.getWorldQuaternion(ob.quaternion);ob.quaternion.multiply(wq.setFromEuler(new THREE.Euler(...s.e)));return;}
  ob.visible=t<clearT;if(!ob.visible)return;const T=t-s.rel;let y,k=cl(T/s.tf);if(T<s.tf)y=s.p0.y-.5*s.g*T*T;else{const T2=T-s.tf,vb=7,tb=2*vb/s.g;y=.7+(T2<tb?vb*T2-.5*s.g*T2*T2:0);}
  ob.position.set(lerp(s.p0.x,s.to[0],k),y,lerp(s.p0.z,s.to[1],k));const q=Math.min(T,s.tf+.35);ob.rotation.set(s.e[0]+s.sp[0]*q,s.e[1]+s.sp[1]*q,s.e[2]+s.sp[2]*q);}
const rideMat=(a,h,loc,k=1)=>{const H=G.hand[h];a.av.root.position.copy(H.localToWorld(loc.clone()));H.getWorldQuaternion(a.av.root.quaternion);a.av.root.quaternion.multiply(wq.setFromEuler(new THREE.Euler(Math.PI/2,0,0)));};
const dadP0=V(0,-8.5,5).applyMatrix4(handAt(1,dadRel)),bakT=allT+.9,bakP0=V(0,-8.5,5).applyMatrix4(handAt(0,bakT));
const ridQ=(h,t)=>new THREE.Quaternion().setFromRotationMatrix(handAt(h,t)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0))),dadQ0=ridQ(1,dadRel),bakQ0=ridQ(0,bakT);
function runRiders(t){
  {const r=dad2.av.root;if(t<dadRel){const g=sm((t-grabT)/1.2);rideMat(dad2,1,V(0,-8.5,lerp(3.2,6.6-1.6,g)));if(g<1){const q0=new THREE.Quaternion().setFromEuler(new THREE.Euler(-96*D,150*D,0,"YXZ"));r.quaternion.slerp(q0,1-g);}}
   else if(t<dadLand+.02){const k=(t-dadRel)/(dadLand-dadRel),e=k*k*.55+k*.45;const end=V(-9,2.35,-.2);r.position.set(lerp(dadP0.x,end.x,sm(k)),lerp(dadP0.y,end.y,e),lerp(dadP0.z,end.z,sm(k)));r.rotation.set(-90*D*sm(k*1.2)+Math.sin(k*9)*.2*(1-k),(90)*D*sm(k*1.3)+Math.sin(k*7)*.4*(1-k),Math.sin(k*8)*.35*(1-k),"YXZ");r.position.x+=2.0*sm(k);const b=1-sm((t-dadRel)/.8);if(b>0)r.quaternion.slerp(dadQ0,b);}
   else{const k=sm((t-S[34]+.15)/.7),b=Math.sin(cl((t-dadLand)/.5)*Math.PI)*-.55;r.position.set(lerp(-7,-12.6,k),lerp(2.35+b,0,k)+Math.sin(k*Math.PI)*.8,lerp(-.2,.6,k));r.rotation.set(lerp(-90,0,k)*D,lerp(90,12,k)*D,0,"YXZ");dad2.blob.position.set(r.position.x,.06,r.position.z);dad2.blob.material.opacity=.9;dad2.blob.visible=true;}}
  {const r=baker2.av.root;if(t<bakT)rideMat(baker2,t<S[18]?1:0,t<S[18]?V(0,-9.5,3):V(0,-8.5,5));else{const T=t-bakT,tf=Math.sqrt(2*(bakP0.y-9)/24),e=sv(0,1.5);if(T<tf){const k=T/tf;r.position.set(lerp(bakP0.x,e.x,k),bakP0.y-12*T*T,lerp(bakP0.z,e.z,k));r.rotation.set(Math.sin(T*3)*.9,T*1.2,Math.sin(T*2.2)*.7);const b=1-sm(T/.6);if(b>0)r.quaternion.slerp(bakQ0,b);}else{const g=sv(6,4.5),q=sm((t-S[33])/.8),b=Math.abs(Math.sin((T-tf)*6))*Math.exp(-(T-tf)*3)*3;r.position.set(lerp(e.x,g.x,q),lerp(8.6+b,0,q)+Math.sin(q*3.14)*2,lerp(e.z,g.z,q));r.rotation.set(0,st.ry+.4,0);const b2=1-sm((T-tf)/.3);if(b2>0)r.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(tf*3)*.9,tf*1.2,Math.sin(tf*2.2)*.7)),b2);baker2.blob.position.set(r.position.x,.06,r.position.z);}}}
}
// mitten after the gift: picked up, handed over, worn on the little finger
function runMitten(t){const ob=mk.ob;const pick=W(37,5),give=W(37,13)+.1,wear=S[38]+.55;if(t<pick)return;const a=kid.anchor.R.localToWorld(V(0,-.5,.1));ob.visible=true;
  if(t<give){ob.position.lerp(a,sm((t-pick)/.2));kid.anchor.R.getWorldQuaternion(wq);ob.quaternion.slerp(wq,sm((t-pick)/.2));}
  else{const H=G.hand[1],pn=H.localToWorld(V(-.6,-22.3,1.9));if(t<wear){ob.position.copy(a).lerp(pn,sm((t-give)/.4));ob.scale.setScalar(.75);}else{const sk=H.children[0].skeleton,bn=sk.bones[1+3*3+2];bn.updateWorldMatrix(true,false);const tip=bn.localToWorld(V(.05,-2.1,0));const k=sm((t-wear)/.6);ob.position.copy(H.localToWorld(V(-.6,-22.3,1.9))).lerp(tip,k);bn.getWorldQuaternion(wq);wq.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI,0,0)));ob.quaternion.slerp(wq,k);ob.scale.setScalar(lerp(.75,2.3,k));}}}
// dust where big things land; soft sprites, no per-frame randomness
const dustT=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,.85)");r.addColorStop(.5,"rgba(255,255,255,.3)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
const puffs=[];const puff=(t,x,z,n=7,s=2.4,c="#d8ccb8",y=.5)=>{for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dustT,color:c,transparent:true,depthWrite:false,opacity:0}));scene.add(m);const a=i/n*6.283+x;puffs.push({m,t,x,z,y,dx:Math.cos(a)*s*1.5,dz:Math.sin(a)*s*1.5,s:s*(.8+hash01(i,7)*.5)});}};
puff(W(0,8),3.4,15.5);puff(W(2,5),13.4,8);puff(W(4,13)-.1,1,24);puff(trip+.38,bkG.x,bkG.z,6,1.6);puff(trip+.75,bkG.x,bkG.z,8,3);puff(pianoT+.72,-11,16.5,11,4.2);grabs.forEach(g=>puff(g[0]-.1,...g[2],8,3.4));for(let i=0;i<14;i++)puff(allSlots[i*3].rel+allSlots[i*3].tf,...allSlots[i*3].to,4,1.5);puff(dadLand,-9,1.4,7,1.8);
const runPuffs=t=>{for(const p of puffs){const k=(t-p.t)/1.1;p.m.visible=k>0&&k<1;if(!p.m.visible)continue;const e=1-(1-k)**3;p.m.position.set(p.x+p.dx*e,p.y+e*p.s*.7,p.z+p.dz*e);p.m.scale.setScalar(p.s*(.6+e*1.6));p.m.material.opacity=.42*(1-k)*sm(k*8);}};
// clouds round his head
const clouds=[];const cT=(()=>{const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");for(let i=0;i<46;i++){const a=hash01(i,61)*6.283,r=hash01(i,62)*66,x=128+Math.cos(a)*r*1.15,y=134+Math.sin(a)*r*.62,s=26+hash01(i,63)*34,q=g.createRadialGradient(x,y-6,0,x,y,s);q.addColorStop(0,"rgba(255,255,255,.34)");q.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(0,0,256,256);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
for(let i=0;i<26;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:cT,transparent:true,depthWrite:false,fog:false,opacity:.85}));const a=i/26*6.283,r=52+hash01(i,71)*60;m.position.set(Math.cos(a)*r,120+hash01(i,72)*58,-92-Math.abs(Math.sin(a))*r*.9);if(i>18)m.position.set((i<22?-1:1)*(44+(i%4)*17),118+hash01(i,3)*22,-60-hash01(i,4)*10);const s=46+hash01(i,73)*46;m.scale.set(s*1.5,s,1);m.userData=[m.position.x,i>18?.35:.75];scene.add(m);clouds.push(m);}
// rain
const RN=900,rainM=new THREE.InstancedMesh(new THREE.BoxGeometry(.035,1.9,.035),new THREE.MeshBasicMaterial({color:"#a9c4ee",transparent:true,opacity:.42,depthWrite:false}),RN);rainM.frustumCulled=false;scene.add(rainM);const rm=new THREE.Matrix4();
const runRain=t=>{const w=wet(t);rainM.visible=w>.01;if(!rainM.visible)return;rainM.material.opacity=.42*w;const B=44;for(let i=0;i<RN;i++){const x=hash01(i,81)*B,y=(hash01(i,82)*B-t*46)%B,z=hash01(i,83)*B;const wr=(v,c)=>((v-c)%B+B*1.5)%B-B/2+c;rm.makeTranslation(wr(x,cam.position.x),wr(y,cam.position.y),wr(z,cam.position.z));rainM.setMatrixAt(i,rm);}rainM.instanceMatrix.needsUpdate=true;};

const track={H:t=>{G.pose(giantState(t));return G.head.position.clone();},L:t=>V(...hT[0](t)),R:t=>V(...hT[1](t)),D:t=>{if(t<dadRel)return dadP0.clone();runRiders(t);return dad2.av.root.position.clone();}};
const grabsX=grabs;const extras=addExtras({scene,S,E_,W,actor,tr,sm,lerp,hash01,dropT,allT,reachT,grabs:grabsX,DUR,trip,fallT});
const api={track,canvas,cam,scene,DUR,actors,G,S,E_,W,T:{jumpT,slip,fallT,grabT,dropT,mitT,reachT,allT,dadRel,dadLand,trip,pianoT,catchT},grabs,world,V,sm,lerp,items,words:WD.words};
api.update=(t)=>{
  const c=tod(t),u=sky.material.uniforms;u.uTop.value.setRGB(...c[0]);u.uHorizon.value.setRGB(...c[1]);u.uHaze.value.setRGB(...c[2]);u.uCloudLight.value.setRGB(...c[3]);u.uCloudDark.value.setRGB(...c[4]);u.uSeed.value=4+t*.006;
  scene.fog.color.setRGB(...c[5]);scene.fog.density=c[6];hemi.color.setRGB(...c[7]);hemi.groundColor.setRGB(...c[8]);hemi.intensity=c[9];key.color.setRGB(...c[10]);key.intensity=c[11];
  const gl=c[13];world.mats.glass.emissiveIntensity=gl*.55;world.mats.lamp.emissiveIntensity=.15+gl*2;world.mats.clock.emissiveIntensity=gl*.5;pl.forEach(l=>l.intensity=gl*52);G.eyeM.emissiveIntensity=cl(gl-.2)*.38;
  const ca=-t*.05-(t>S[11]?(t-S[11])*.35:0);world.hands[0].rotation.z=-.9-t*.03-sm((t-W(11,8))/2)*1.05;world.hands[1].rotation.z=-2.1-t*.3-sm((t-W(11,8))/2)*12.566;
  evalActors(t);
  // baker's dropped tray buns ride the tray until the trip
  const gs=giantState(t);const rr=tripR(t);G.root.rotation.set(rr[0],0,rr[1]);G.pose(gs);G.root.position.y=0;
  scene.updateMatrixWorld(true);
  for(const k in actors){const a=actors[k];if(a.vis(t)===false)a.av.root.visible=false;}
  if(dad2.vis(t)||baker2.vis(t)){runRiders(t);}
  scene.updateMatrixWorld(true);
  for(const it of items){runItem(it,t);if(it.o.tb!=null&&t<it.o.drop&&it.ob.visible){it.ob.position.copy(tray.ob.position).add(V((it.o.tb-2)*.55,.42,(it.o.tb%2-.5)*.6).applyAxisAngle(V(0,1,0),baker.av.root.rotation.y));it.ob.rotation.set(0,0,0);}if(it.o.tray&&t<it.o.drop){const a=baker.anchor;const p=a.L.localToWorld(V(0,0,.5)).add(a.R.localToWorld(V(0,0,.5))).multiplyScalar(.5);it.ob.position.copy(p);it.ob.rotation.set(0,baker.av.root.rotation.y,0);}}
  for(const s of sc){if(!s.ob.visible)continue;const k=[6,7,8].map(i=>W(23,i)).reduce((a,w)=>a*(1-Math.exp(-(((t-w-.08)/.09)**2))),1);s.ob.b.forEach((b,i)=>b.rotation.z=(i?-1:1)*.5*k);}
  mits.R.visible=t<W(27,4)||t>1e9;
  allSlots.forEach(s=>runSlot(s,t));runMitten(t);extras(t);strs.forEach(f=>f(t));runPuffs(t);
  const b=bhT(t);BH.visible=BH.sl.visible=t>S[40]-.3;if(BH.visible){BH.position.set(b[0],b[1],b[2]);BH.rotation.set(.12,.2,0);BH.curl(.28+b[3]*.5,.9);BH.sl.position.copy(BH.position);}
  for(const m of clouds){m.position.x=m.userData[0]+Math.sin(t*.07+m.userData[0])*5;m.material.color.setRGB(...c[3]);m.material.opacity=m.userData[1]*.9*cl(.35+c[9]-.4);}
  api.camera(t);runRain(t);
  // shadow box follows the view, snapped to whole texels so edges never crawl
  const d=V(...c[12]).normalize(),f=api.focus.clone();const ax=V(0,1,0).cross(d).normalize(),ay=d.clone().cross(ax),tx=2*EXT/q.sh;const a1=Math.round(f.dot(ax)/tx)*tx,a2=Math.round(f.dot(ay)/tx)*tx,a3=f.dot(d);f.set(0,0,0).addScaledVector(ax,a1).addScaledVector(ay,a2).addScaledVector(d,a3);key.target.position.copy(f);key.position.copy(f).addScaledVector(d,210);key.target.updateMatrixWorld();
};
const comp=makePipeline(R,scene,cam,width*q.ss,height*q.ss,post);
api.render=()=>{applyToneMapping(R,post);comp.render();};
return api;}
