import subprocess,sys,numpy as np
f=sys.argv[1];a=np.frombuffer(subprocess.run(f"ffmpeg -v error -i {f} -vf scale=90:160 -f rawvideo -pix_fmt gray -".split(),capture_output=True).stdout,np.uint8).reshape(-1,160,90)[:,40:108].astype(np.float32)
d=np.abs(np.diff(a,axis=0)).mean((1,2));n=len(d);med=np.array([np.median(d[max(0,i-6):i+7]) for i in range(n)])
print("frames",n+1,"fps 50");print("jumps",[round((i+1)/50,2) for i in range(n) if d[i]>3*med[i]+5])
m=a.mean((1,2));print("one-frame flashes",[round(i/50,2) for i in range(1,len(m)-1) if abs(m[i]-(m[i-1]+m[i+1])/2)>4]);print("repeated frames",int((d<.01).sum()),"black",int((m<2).sum()))
