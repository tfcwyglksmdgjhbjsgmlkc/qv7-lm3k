import json,sys,numpy as np,soundfile as sf,subprocess,re
S=sys.argv[1];R=48000;WD=json.load(open('words.json'));DUR=WD['dur'];N=int(DUR*R)
def load(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
by={}
for w in WD['anc']: by.setdefault(w['s'],[]).append(w['t'])
W=lambda s,i:by[s][i];B=[x[0] for x in WD['sent']];E=[x[1] for x in WD['sent']]
T=json.loads(open('check.txt').read());G=T['grabs'];T=T['T']
fx=np.zeros((N+R*8,2));cache={}
def snd(n):
    if n not in cache:
        a=load(f'{S}/gen/{n}.wav' if re.search(r'_\d$',n) else f'sfx/{n}.wav');a/=max(1e-6,np.abs(a).max());e=np.abs(a).max(1);on=np.argmax(e>.06);a=a[max(0,on-200):];cache[n]=(a,int(np.argmax(np.convolve(np.abs(a).max(1),np.ones(480)/480,'same'))))
    return cache[n]
def put(n,t,g=.5,pk=False,rate=1,pan=0,cut=None,fi=0):
    a,p=snd(n)
    if rate!=1:
        i=np.arange(0,len(a)-1,rate);k=i.astype(int);f=(i-k)[:,None];a=a[k]*(1-f)+a[k+1]*f;p=int(p/rate)
    if cut: a=a[:int(cut*R)].copy();m=min(len(a),int(.25*R));a[-m:]*=np.linspace(1,0,m)[:,None]
    if fi: a=a.copy();m=min(len(a),int(fi*R));a[:m]*=np.linspace(0,1,m)[:,None]
    i=int(t*R)-(p if pk else 0)
    if i<0: a=a[-i:];i=0
    a=a[:len(fx)-i];fx[i:i+len(a)]+=a*g*np.array([min(1,1-pan),min(1,1+pan)])
def loop(n,t0,t1,g,f=1.):
    a,_=snd(n);L=int((t1-t0)*R);X=R
    if len(a)<2*X: X=len(a)//4
    o=np.zeros((L+len(a),2));i=0
    while i<L:
        b=a.copy();b[:X]*=np.linspace(0,1,X)[:,None];b[-X:]*=np.linspace(1,0,X)[:,None];o[i:i+len(b)]+=b;i+=len(a)-X
    o=o[:L];m=min(L//2,int(f*R));o[:m]*=np.linspace(0,1,m)[:,None];o[-m:]*=np.linspace(1,0,m)[:,None];i=int(t0*R);o=o[:len(fx)-i];fx[i:i+len(o)]+=o*g
def grab(t,g=.7,v=5): put(f'grab_{v}',t,g,True);put('step_2',t,g*.7);put('whoosh_air',t-.35,g*.45)
# ambience
for a,b in((0,B[11]),(B[23],B[39])): loop('town_1',max(0,a-.3),b,.10)
for a,b in((B[11],B[14]),(B[18],B[23]),(B[39],DUR)): loop('night_4',a,b,.10)
loop('rain_heavy',B[14],E[17]+1,.20);put('thunder',B[14]+.5,.35);put('thunder',T['fallT']-.1,.5)
# opening law
put('pop_b',W(0,5)+.05,.3);grab(W(0,8),.75,4)
put('step_0',B[1]+.3,.5);put('step_1',B[1]+1.9,.5);put('creak_1',W(1,8),.28)
grab(W(2,5),.6,3);put('pop',W(3,3),.3);put('swoosh_0',W(3,6),.4,True);grab(W(4,13)-.1,.6)
for i in(3,6,9): put('rope_1' if 0 else 'pop_soft',W(6,i) if len(by[6])>i else B[6]+i*.2,.25)
# baker
put('trip_2',T['trip'],.55,True);put('bread_0',T['trip']+.35,.5);put('crowd_panic',T['trip']+.5,.14,cut=1.6);grab(T['trip']+.72,.8,4);put('swoosh_2',T['trip']+1.3,.4)
# clock, catch
put('windup_1',W(11,3),.45);put('clock_tick',B[11],.3);put('bell_2',E[11]-.2,.22)
put('whoosh_quick',T['jumpT'],.45);put('land_1',T['catchT'],.55,True);put('catch_4',T['catchT'],.5)
put('ladder_4',T['slip'],.55,True);put('fall_1',T['fallT'],.18);put('whoosh_short',T['fallT'],.4);put('riser_fear',T['grabT'],.3,True);grab(T['grabT'],.95,4);put('growl_0',T['grabT']+.5,.3)
put('groan_0',B[20],.45);put('creak_0',B[21],.25);put('transition',B[23]-.35,.3)
# plan
for i in range(5): put('snip_4',B[23]+.25+i*.42,.4,cut=.3,rate=1+.05*(i%3),pan=(-.4,.4,0)[i%3])
put('riser',T['dropT'],.3,True)
for k in range(3): put(f'clatter_{k}',T['dropT']+.25+k*.15,.4,pan=(-.3,0,.3)[k])
put('growl_2',T['dropT']+.5,.3);put('whoosh_quick',T['pianoT']-.1,.4);put('piano_1',T['pianoT']+.72,.75,True)
for k,g in enumerate(G): grab(g,.55,3+k%3)
put('pop_soft',T['mitT'],.5);put('tremor_0',B[28],.35);put('creak_2',W(28,4),.35);put('riser_burst',T['allT'],.35,True)
put('swoosh_1',T['reachT'],.5,True);put('growl_1',T['allT'],.45,True)
for k in range(4): put(f'clatter_{k%3}',T['allT']+.5+k*.55,.5,rate=.9+.07*k,pan=(-.4,.4,-.2,.2)[k])
put('step_2',T['allT']+.9,.5);put('fall_0',T['dadRel']+.2,.2);put('land_1',T['dadLand'],.75,True);put('crowd_cheer',T['dadLand']+.4,.28,cut=3,fi=.3)
put('swoosh_2',B[34]+.9,.5,True);put('step_1',W(34,10),.3);put('pop_b',W(34,10)+.15,.3)
put('groan_2',B[36]+.2,.6);put('step_0',W(37,11)-.3,.3);put('bell_pop',W(37,13)+.1,.35);put('pop_soft_in',B[38]+.55,.4);put('groan_1',B[38]+1.5,.4,rate=1.25);put('crowd_cheer',B[38]+.8,.2,cut=2.5,fi=.3)
# the bigger one
put('transition',B[39]-.35,.3);put('trip_1',W(39,4),.3);put('step_2',W(39,4)+.25,.8,rate=.9);put('bigstep_2',W(39,4)+.5,.6);put('tremor_2',B[40],.7,rate=.8);put('riser_fear',DUR-.5,.4,True);put('bigstep_1',DUR-.75,.9,True)
put('meow_0',T['trip']+.65,.3);put('meow_0',B[33]+.55,.25,rate=1.1)
for t in (W(0,8)+.1,T['trip']+.8,G[2],T['allT']+.2): put('flock_0',t,.22,cut=2)
fx=fx[:N]
voice=load('audio/voice.wav');voice=np.pad(voice,((0,max(0,N-len(voice))),(0,0)))[:N];voice/=np.abs(voice).max()
rms=lambda a:np.sqrt((a**2).mean());act=np.abs(voice).max(1);win=int(.15*R);env=np.sqrt(np.convolve((act**2)[::48],np.ones(win//48)/(win//48),'same'));env=np.repeat(env,48)[:N];env=np.pad(env,(0,N-len(env)));talk=env>.03
vr=np.sqrt((voice[talk]**2).mean());voice*=.16/vr;vr=.16
song=load(f'{S}/an/song.wav')[:N];song=np.pad(song,((0,N-len(song)),(0,0)));song*=vr*10**(-8/20)/rms(song)
k=np.ones(int(.35*R/48));k/=k.size;duck=np.convolve(np.minimum(1,env[::48]/.05),k,'same');duck=np.clip(np.interp(np.arange(N),np.arange(len(duck))*48,duck),0,1)[:,None]
song*=10**(-4*duck/20);fl=int(1.2*R);song[-fl:]*=np.linspace(1,0,fl)[:,None]**1.5;song[:4800]*=np.linspace(0,1,4800)[:,None]
fx*=10**(-3*duck/20);fx=np.tanh(fx*.62)*.72
fx[-2400:]*=np.linspace(1,0,2400)[:,None]
for nm,m in(('mix',voice+song+fx),('mix_nomusic',voice+fx),('fx',fx)):
    sf.write(f'audio/{nm}.wav',np.clip(m,-1.6,1.6).astype(np.float32),R,subtype='FLOAT')
t=talk;print('voice over music %.1f dB, voice over fx %.1f dB'%(20*np.log10(vr/np.sqrt((song[t]**2).mean())),20*np.log10(vr/np.sqrt((fx[t]**2).mean()))))
