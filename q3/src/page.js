import { make } from "./main.js";import { rig } from "./camera.js";
const KEYW=new Set(["DROP","DROPPED","GIANT","GOT","FELL","FELL.","THREE","SNIP","EVERYTHING","HANDS","RULE","GONE","BIGGER","STRING","TRIPPED","NO"]);
window.init=async(w,h,q)=>{const f=new FontFace("Cap","url(data:font/ttf;base64,"+window.FONT+")");await f.load();document.fonts.add(f);
  const a=make(w,h,q);rig(a);window.A=a;const out=document.createElement("canvas");out.width=w;out.height=h;const g=out.getContext("2d",{willReadFrequently:true});
  // motion blur + anti-shimmer: 2..14 sub-frames, more when the camera or the thing it looks at moves fast; averaged in float
  const acc=new Float32Array(w*h*3),base=[[0,0,-12],[-3,4,-12],[3,-4,-12],[0,0,-70],[-16,22,-70],[16,-22,-70]];
  const look=(t,world)=>{a.update(t);a.scene.updateMatrixWorld(true);a.cam.updateMatrixWorld();const c=a.cam,W=world||base.map(b=>c.localToWorld(a.V(...b)));
    const px=v=>{const z=v.clone().applyMatrix4(c.matrixWorldInverse).z,q=v.clone().project(c);return z<-.5&&Math.abs(q.x)<1.3&&Math.abs(q.y)<1.3?[q.x*w/2,q.y*h/2]:null;};
    const mov=[...a.G.hand,a.G.head,a.actors.kid.av.root,a.actors.dad.av.root,a.actors.dad2.av.root,a.actors.baker.av.root].map(o=>o.getWorldPosition(a.V()));return{W,p:[...W,...mov].map(px)};};
  const moved=(t,s)=>{const A=look(t),B=look(t+s,A.W);let m=0;A.p.forEach((p,i)=>{const q=B.p[i];if(p&&q)m=Math.max(m,Math.hypot(p[0]-q[0],p[1]-q[1]));else if(p&&i<6)m=Math.max(m,200);});return m;};
  const halt=(n,b)=>{let f=1,r=0;while(n>0){f/=b;r+=f*(n%b);n=Math.floor(n/b);}return r;};
  window.moved=moved;
  window.frame=(t,o={})=>{const sh=o.shutter||0,mx=o.blur||1;let n=1;
    if(mx>1){const cut=a.cuts.some(c=>t<c&&t+sh>=c),px=cut?0:moved(t,sh);n=Math.max(o.min||2,Math.min(mx,Math.ceil(px/5.5)));acc.fill(0);
      for(let j=0;j<n;j++){a.update(cut?t:t+j/n*sh);a.cam.setViewOffset(w,h,halt(j+1,2)-.5,halt(j+1,3)-.5,w,h);a.cam.updateProjectionMatrix();a.render();g.drawImage(a.canvas,0,0,w,h);const d=g.getImageData(0,0,w,h).data;for(let i=0,k=0;k<acc.length;i+=4,k+=3){acc[k]+=d[i];acc[k+1]+=d[i+1];acc[k+2]+=d[i+2];}}
      a.cam.clearViewOffset();const im=g.createImageData(w,h),d=im.data;for(let i=0,k=0;k<acc.length;i+=4,k+=3){d[i]=acc[k]/n+.5;d[i+1]=acc[k+1]/n+.5;d[i+2]=acc[k+2]/n+.5;d[i+3]=255;}g.putImageData(im,0,0);window.lastN=n;}
    else{a.update(t);a.render();g.globalAlpha=1;g.imageSmoothingQuality="high";g.drawImage(a.canvas,0,0,w,h);}
    const fade=Math.max(0,(t-(a.E_[40]+.35))/.45);if(fade>0){g.fillStyle=`rgba(0,0,0,${Math.min(1,fade)})`;g.fillRect(0,0,w,h);}
    if(!o.nocap){let c=null;for(const x of a.words)if(x.t<=t)c=x;else break;const last=c&&t>a.E_[c.s]+.3;if(c&&!last){const s=c.w.toUpperCase().replace(/[.,?]/g,""),z=h*.036;g.font=`${z}px Cap`;g.textAlign="center";g.textBaseline="alphabetic";g.lineJoin="round";const age=Math.min(1,(t-c.t)/.07),k=.86+.14*age;g.save();g.translate(w/2,h*.71);g.scale(k,k);g.lineWidth=z*.3;g.strokeStyle="#000";g.strokeText(s,0,z*.05);g.fillStyle=KEYW.has(s)?"#ffd91f":"#fff";g.fillText(s,0,0);g.restore();}}
    return out.toDataURL("image/jpeg",o.q||.9).slice(23);};
  return{dur:a.DUR};};
