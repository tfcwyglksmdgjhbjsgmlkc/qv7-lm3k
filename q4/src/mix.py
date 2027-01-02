import json,sys,subprocess,numpy as np,soundfile as sf
R=48000;WD=json.load(open('words.json'));D=WD['dur'];T0=WD['T0'];N=int(D*R);G='/tmp/claude-0/s/863366421927/scratchpad/gen/';F='/home/user/giant-drop/sfx/';rng=np.random.default_rng(3)
load=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
fx=np.zeros((N+R*8,2));tm=lambda d:np.arange(int(d*R))/R
def snd(n):
    a=load((G if n[-2]=='_' and n[-1].isdigit() else F)+n+'.wav');a/=np.abs(a).max()+1e-9;on=np.argmax(np.abs(a).max(1)>.06);return a[max(0,on-200):]
def put(a,t,g,pan=0,rate=1,cut=None,x=True):
    if isinstance(a,str):a=snd(a)
    if a.ndim==1:a=np.stack([a,a],1)
    if rate!=1:
        i=np.arange(0,len(a)-1,rate);k=i.astype(int);f=(i-k)[:,None];a=a[k]*(1-f)+a[k+1]*f
    if cut:a=a[:int(cut*R)].copy();m=int(.2*R);a[-m:]*=np.linspace(1,0,m)[:,None]
    i=int((t+(T0 if x else 0))*R);a=a[:max(0,len(fx)-i)];fx[i:i+len(a)]+=a*g*np.array([min(1,1-pan),min(1,1+pan)])
def bed(a,t0,t1,g,f=1.):
    if isinstance(a,str):a=snd(a)
    if a.ndim==1:a=np.stack([a,a],1)
    L=int((t1-t0)*R);X=min(R,len(a)//4);o=np.zeros((L+len(a),2));i=0
    while i<L:
        b=a.copy();b[:X]*=np.linspace(0,1,X)[:,None];b[-X:]*=np.linspace(1,0,X)[:,None];o[i:i+len(b)]+=b;i+=len(a)-X
    o=o[:L];m=min(L//2,int(f*R));o[:m]*=np.linspace(0,1,m)[:,None];o[-m:]*=np.linspace(1,0,m)[:,None];i=max(0,int((t0+T0)*R));o=o[max(0,-int((t0+T0)*R)):];o=o[:len(fx)-i];fx[i:i+len(o)]+=o*g
def lp(x,c):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(f/c)**4),len(x))
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X*(f>lo)/(1+(f/hi)**4),len(x))
nm=lambda a:a/np.abs(a).max()
# the clock: a wooden tick that climbs in pitch as you shrink, plus a soft "zip" for every halving
def tick(n):
    t=tm(.16);f=520*2**(n/40);return nm(np.sin(2*np.pi*f*t)*np.exp(-t*55)+.5*np.sin(2*np.pi*f*2.7*t)*np.exp(-t*90)+.25*rng.normal(size=len(t))*np.exp(-t*400))
def zp(n):
    d=.34;t=tm(d);f0=900*2**(-(n%8)/12);ph=2*np.pi*np.cumsum(f0*2**(-1.3*t/d))/R;return nm((np.sin(ph)+.3*np.sin(2*ph))*np.sin(np.pi*np.minimum(1,t/d))**2)
for n in range(0,65):
    q=1 if n<34 or n>47 else .55
    put(tick(n),n,.30*q);
    if n<64:put(zp(n),n+.02,.085*q,pan=.25*(-1)**n)
def beat(t,g):
    for dt,k in((0,1),(.2,.7)):
        a=tm(.3);put(nm(np.sin(2*np.pi*(52*a+5*np.exp(-a*18)))*np.exp(-a*13)),t+dt,g*k)
def drone(d,fs,am=.13):
    t=tm(d);o=np.zeros((len(t),2))
    for i,f in enumerate(fs):
        for c in(0,1):o[:,c]+=np.sin(2*np.pi*f*(1+(c-.5)*.004)*t+i)*(1+.35*np.sin(2*np.pi*am*(1+i*.37)*t+i*2+c))/(1+i*.5)
    return o/np.abs(o).max()
wn=rng.normal(size=R*10);air=np.stack([lp(bp(wn,120,2000),700),lp(bp(rng.normal(size=R*10),120,2000),700)],1);air/=np.abs(air).max();wat=np.stack([lp(wn,260),lp(rng.normal(size=R*10),260)],1);wat/=np.abs(wat).max()
# places
bed('night_4',-3,5,.07);put('meow_0',2.9,.30,pan=-.3);put('swoosh_1',4.3,.3,pan=-.3);put('pounce_0',4.95,.6,pan=-.3);put('growl_0',4.5,.16,rate=1.5,cut=1.2)
for k in range(12):put('pop_soft',4.35+k*.15,.10,pan=.2*(-1)**k,rate=1.3)
put('pounce_0',6.2,.65,pan=-.2);put('whoosh_quick',6.15,.35);put('pop_0',6.75,.35);bed(air,6.5,10.5,.10)
put('whoosh_air',9.35,.45);put('whoosh_quick',9.5,.25);put('pop_0',11.12,.5);put('pop_soft',11.12,.4)
bed(air,10.5,16,.05);put('creak_2',11.5,.10,rate=1.6);put('munch_0',12.5,.5,pan=.35);put('pop_b',14.25,.25);put('whoosh_short',15.2,.35)
bed(wat,15.5,33.5,.28,1.5);bed('swarm_0',16,24.5,.12,1.5);put('squish_0',18.3,.22,pan=.3);put('squish_0',20.2,.22,pan=-.3,rate=1.2)
for i,f in enumerate((392,494,587,740,880)):
    t=tm(1.6);put(nm(np.sin(2*np.pi*f*t)*np.exp(-t*2.2)*np.minimum(1,t*30)),20.9+i*.14,.07,pan=-.4+.2*i)
t=tm(1.3);put(nm(np.sin(2*np.pi*np.cumsum(620*2**(-2.2*t/1.3))/R)*np.sin(np.pi*t/1.3)),22.1,.13) # colour drains away
put('groan_1',25.5,.13,rate=1.9,cut=1.3,pan=.4);put('pop_soft',26.3,.25);put('whoosh_air',27.3,.35);put('squish_0',27.5,.15)
bed(drone(12,[146.8,220,293.7,370]),28,33.6,.10,1.2)
for i in range(14):
    f=[587,740,880,1109,1175][i*3%5];t=tm(.9);put(nm(np.sin(2*np.pi*f*t)*np.exp(-t*5)),29.1+i*.28,.045,pan=.5*np.sin(i*2))
put('riser',33.2,.18,cut=1.4);put('whoosh_air',34.3,.5,rate=.8)
bed(drone(12,[49,73.5,98.2]),34.3,48,.15,1.5)
for k in range(8):beat(35.6+k*1.5,.30)
put('bell_2',39.6,.10,rate=1.5);put('crowd_cheer',40.9,.10,cut=2.6);put('pop_b',43.05,.28);put('riser',46.6,.22,cut=1.5);put('bell_pop',48.02,.35)
bed(drone(12,[65.4,98,130.8,196]),47.6,54,.16,1);put('whoosh_air',51.3,.5,rate=.9);put('squish_0',51.4,.2,rate=.8)
bed(drone(12,[55,82.4,138.6]),53,62,.13,1)
for i in range(44):
    t=tm(.12);f=900+rng.random()*1900;put(nm(np.sin(2*np.pi*f*t*(1+t*3))*np.exp(-t*32)),53.4+i*.17+rng.random()*.06,.035*min(1,(61.5-53.4-i*.17)/2),pan=rng.random()*1.4-.7)
beat(65.6,.16);put('swoosh_0',67.1,.22);put('click',67.66,.45);put('pop_soft',67.68,.35)
# the way home and the last mistake
RT=WD['words'][[i for i,w in enumerate(WD['words']) if w['s']==23][6]]['t']+.05-T0;L=74.05-RT
t=tm(L);ph=2*np.pi*np.cumsum(90*2**(4.2*(t/L)))/R;put(nm((np.sin(ph)+.4*np.sin(2*ph))*np.minimum(1,t*3)*np.minimum(1,(L-t)*8)),RT,.10);w=air[:len(t)]*np.linspace(.2,1,len(t))[:,None];put(w,RT,.4)
k=0;u=0
while u<L-.1:put(tick(64*(1-u/L)),RT+u,.12,pan=.3*(-1)**k);u+=.085;k+=1
put('pounce_0',74.05,.6);put('pop_0',74.05,.3);bed('night_4',74,81,.07);put('meow_0',74.45,.12,rate=.9,pan=-.3)
B=[w for w in WD['words'] if w['s']==25][5]['t']-.1-T0
put('creak_0',B-.45,.35);put('crash_0',B+.02,.85);put('grab_4',B+.08,.6);put('clatter_1',B+.7,.3);put('clatter_2',B+1.2,.22)
g0=WD['sent'][26][0]+.1-T0
t=tm(1.6);put(nm(np.sin(2*np.pi*np.cumsum(70*2**(1.6*t/1.6))/R)*np.sin(np.pi*np.minimum(1,t/1.6))),g0,.3);put('creak_1',g0+.1,.3,rate=.8);put('tremor_0',g0,.35);put('bigstep_1',g0+1.15,.6)
v=load('audio/voice.wav')[:N];v=np.pad(v,((0,N-len(v)),(0,0)));v/=np.abs(v).max()
# duck effects gently under the voice
e=np.convolve(np.abs(v).max(1),np.ones(int(.12*R))/int(.12*R),'same');e=np.clip(e/.12,0,1);fx=fx[:N]*(1-.38*e)[:,None]
m=v*.8+fx*.9;fo=int(.25*R);m[-fo:]*=np.linspace(1,0,fo)[:,None];sf.write('audio/mix.wav',m/max(1,np.abs(m).max()/.98),R)
rms=lambda a:20*np.log10(np.sqrt((a[e>.5]**2).mean())+1e-9);print('voice over sfx dB',round(rms(v*.8)-rms(fx*.9),1))
subprocess.run('ffmpeg -v error -y -i audio/mix.wav -af loudnorm=I=-14.5:TP=-1.4:LRA=9 -ar 48000 -c:a aac -b:a 192k audio/mix.m4a',shell=True,check=True)
