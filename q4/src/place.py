import json,numpy as np,soundfile as sf,subprocess
L=[l.strip() for l in open("script.txt") if l.strip()];sr=24000
seg=np.load("audio/seg.npy",allow_pickle=True);al=json.load(open("audio/al.json"));ws=al["ws"]
T={};out=np.zeros(int(90*sr));S=[];R=[]
tempo=[.92]*len(L);tempo[14]=.72;tempo[18]=.85;tempo[24]=.9
def st(x,k):
    sf.write("/tmp/_a.wav",np.asarray(x,dtype=np.float32),sr);subprocess.run(f"ffmpeg -v error -y -i /tmp/_a.wav -af rubberband=tempo={k}:formant=preserved /tmp/_b.wav",shell=True,check=True);return sf.read("/tmp/_b.wav")[0]
go=[w for w in ws if w["s"]==0][-1];t_go=.25+(go["t"]-al["meta"][0])/tempo[0];T0=round(t_go+.05,2)
at=[None,1.0,2.05,4.2,7.0,9.3,12.0,14.25,17.0,20.0,22.0,25.0,29.0,33.0,36.2,38.3,40.6,44.3,48.0,50.0,54.4,64.1,66.5,69.0,72.35,74.6,77.0]
for i,s in enumerate(seg):
    a=st(s,tempo[i]);t=.25 if i==0 else T0+at[i];F=150;a[:F]*=np.linspace(0,1,F);a[-F:]*=np.linspace(1,0,F)
    k=int(t*sr);out[k:k+len(a)]+=a;S.append([round(t,3),round(t+len(a)/sr,3)])
    for w in ws:
        if w["s"]==i:R.append(dict(w=w["w"],s=i,t=round(min(max(t+(w["t"]-al["meta"][i])/tempo[i],t),S[-1][1]-.1),3)))
for i in range(len(S)-1):
    if S[i][1]>S[i+1][0]-.05:print("TIGHT",i,S[i],S[i+1])
for i in range(1,len(R)):R[i]["t"]=max(R[i]["t"],R[i-1]["t"]+.06)
c,_=sf.read("audio/c24.wav");c=c*np.sqrt((np.concatenate([np.asarray(x,dtype=float) for x in seg])**2).mean()/(c**2).mean())
for i,((p,q),w) in enumerate(zip([[0.01,.37],[.75,1.28],[1.65,2.2],[2.54,3.13]],["Sixty","Sixty-one","Sixty-two","Sixty-three"])):
    x=c[int(p*sr):int(q*sr)].copy();x[:120]*=np.linspace(0,1,120);x[-400:]*=np.linspace(1,0,400);t=T0+60+i+.03;k=int(t*sr);out[k:k+len(x)]+=x;S.append([round(t,3),round(t+len(x)/sr+.1,3)]);R.append(dict(w=w,s=len(L)+i,t=round(t,3)))
R.sort(key=lambda w:w["t"])
dur=T0+80.1;out=out[:int(dur*sr)];out*=.9/abs(out).max();sf.write("audio/voice.wav",out,sr)
json.dump(dict(dur=round(dur,3),T0=T0,sent=S,words=R),open("words.json","w"));print(T0,dur);print([(w["w"],round(w["t"]-T0,2)) for w in R if w["s"] in(0,2,13,23,24,25,26)])
