# A small band of real CC0 instrument recordings (VCSL, VSCO 2 CE): notes joined, soft entrances, seamless loops
import numpy as np, pickle, subprocess, os
from scipy.signal import lfilter, butter, sosfilt, fftconvolve, resample_poly
from scipy.io import wavfile
SR=44100; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../public/sound/'); rng=np.random.default_rng(8); S=pickle.load(open('/tmp/t/music/s.pkl','rb'))
NOTE={'C':60,'D':62,'E':64,'F':65,'G':67,'A':69,'b':70,'B':71,'c':72,'d':74,'e':76}
P=lambda s:[(NOTE[t[0]],float(t[1:])) for t in s.split()]
def begin(bars,beat,lean=.05):
    """A new tune: length in bars of six beats; every phrase of eight bars leans back a little at its end."""
    global clock,T,L,N,bus,BARS
    e=np.arange(bars*6+60); b8=(e//6)%8; pos=e%6; BARS=bars
    slow=1+lean*((b8==3)&(pos>2))+np.where(b8==7,lean+lean*.5*pos,0)+lean*.6*((b8==0)&(pos<2))
    clock=np.concatenate([[0],np.cumsum(beat*slow)]); T=lambda x:np.interp(x,np.arange(len(clock)),clock); L=int(T(bars*6)*SR); N=L+7*SR; bus={}
def put(b,t,x,pan):
    y=bus.setdefault(b,np.zeros((N,2))); i=int(t*SR); x=x[:N-i]; w=.75
    m=x.mean(1,keepdims=True); x=m+(x-m)*w; y[i:i+len(x)]+=x*[np.cos((pan+1)*np.pi/4)*1.41,np.sin((pan+1)*np.pi/4)*1.41]
cache={}
def samp(k,m,sec,off=0.):
    base,x,r=min(S[k],key=lambda s:abs(s[0]-m)); q=(k,m)
    if q not in cache:
        rt=2**((m-base)/12); n=int((len(x)-2)/rt); p=np.arange(n)*rt
        up=resample_poly(x,2,1,axis=0); cache[q]=np.stack([np.interp(p*2,np.arange(len(up)),up[:,c]) for c in(0,1)],1)/r*.06
    y=cache[q]; o=int(off*SR); y=y[o:o+int(sec*SR)].copy(); return y
lp=lambda x,f:sosfilt(butter(1,min(f,20000)/(SR/2),output='sos'),x,axis=0)
def harp(t,m,v,ring,pan=-.22):
    x=samp('harpf',m,ring); n=len(x); f=min(n,int(.7*SR)); x[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]**2; put('harp',max(0,t+rng.normal(0,.007)),lp(x,2200+5200*v)*v,pan)
def line(k,start,notes,v,oct,pan,xf,skip,arc=(.72,1,.6),lpf=9000):   # one breath, one bow: notes melt into each other
    t=start; z=[]
    for m,d in notes: z.append((T(t),T(t+d),m)); t+=d
    t0,t1=z[0][0],z[-1][1]-.12; tot=int((t1-t0+.6)*SR); out=np.zeros((tot,2))
    for i,(a,b,m) in enumerate(z):
        last=i==len(z)-1; dur=(b-a)+(xf if not last else -.12+.45); x=samp(k,m+oct,dur,0 if i==0 else skip); n=len(x); w=np.ones(n)
        fi=int((.11 if i==0 else xf)*SR); w[:fi]*=np.sin(np.linspace(0,np.pi/2,fi)); fo=int((.45 if last else xf)*SR); w[-fo:]*=np.cos(np.linspace(0,np.pi/2,fo))
        if b-a>.75: w*=1+.12*np.sin(np.linspace(0,np.pi,n))
        j=int((a-t0)*SR); x=(x*w[:,None])[:tot-j]; out[j:j+len(x)]+=x
    u=np.linspace(0,1,tot); out*=np.interp(u,[0,.55,1],arc)[:,None]; put(k,t0,lp(out,lpf)*v,pan)
def harpline(bar,notes,v):
    t=bar*6
    for m,d in notes:
        s=1 if t%3==0 else .82; harp(T(t),m,v*s,3.2)
        if d>=5: harp(T(t+3),m-7 if m==69 else m-5,v*.42,2.6); harp(T(t+4),m,v*.45,2.4); harp(T(t+5),m-7 if m==69 else m-5,v*.36,2.2)
        t+=d
def comp(bar,roots,v):
    for i,r in enumerate(roots):
        for k,(iv,q) in enumerate(((0,1),(7,.55),(12,.62),(7,.5),(12,.6),(7,.45))): harp(T((bar+i)*6+k)+.004*k,r+iv,v*q,2.8,.12)
def drum(bar,v):
    for k,q,n in((0,1,'HDrumL_Hit_v3_rr1_Sum.wav'),(3,.55,'HDrumL_Hit_v3_rr2_Sum.wav'),(5,.35,'HDrumS_Hit_v3_rr2_Sum.wav')):
        x=S['drum'][n]; put('drum',max(0,T(bar*6+k)+rng.normal(0,.006)),lp(lp(x/np.abs(x).max(),700),1500)*v*q*rng.uniform(.88,1.05),.08)
def drone(notes,shape,every=4.6):
    """Celli re-bowed under each other, no seam to be heard; it wraps round the loop."""
    tot=L/SR; seg=tot/round(tot/every)
    for j,(m,v,p) in enumerate(notes):
        for i in range(round(tot/seg)):
            x=samp('cel',m,seg*1.5,.15); n=len(x); f=int(seg*.5*SR); w=np.ones(n); w[:f]=np.sin(np.linspace(0,np.pi/2,f)); w[-f:]*=np.cos(np.linspace(0,np.pi/2,f))
            t=i*seg+(0,seg*.5,seg*.25)[j]; x=lp(x*w[:,None],2600)*v
            k=int(t*SR); y=bus.setdefault('drone',np.zeros((N,2))); idx=(k+np.arange(n))%L; g=np.interp((idx/SR)/tot*BARS,*shape); y[idx]+=x*g[:,None]*[1-p*.4,1+p*.4]
def finish(name,gains,room=.36,loud=.85):
    mix=sum(bus[k]*g for k,g in gains.items())
    mix=sosfilt(butter(2,32/(SR/2),'high',output='sos'),mix,axis=0)
    # a stone room
    n=int(SR*2.8); t=np.arange(n)/SR; ir=np.zeros((n,2))
    for lo,hi,rt in((120,500,2.3),(500,2000,1.9),(2000,6000,1.1)): ir+=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),rng.normal(size=(n,2)),axis=0)*np.exp(-6.9*t/rt)[:,None]
    ir*=np.clip(t/.03,0,1)[:,None]; ir=np.concatenate([np.zeros((int(.018*SR),2)),ir]); ir/=np.sqrt((ir**2).sum(0))
    mix=mix+room*np.stack([fftconvolve(mix[:,c],ir[:,c])[:N] for c in(0,1)],1)
    out=mix[:L].copy(); out[:N-L]+=mix[L:]
    env=np.sqrt(np.convolve((out**2).mean(1)[::50],np.ones(882)/882,'same')); g=(np.maximum(env,1e-5)/env.max())**-.18; out*=np.interp(np.arange(L),np.arange(len(g))*50,g)[:,None]
    pk=np.percentile(np.abs(out),99.97); out=np.tanh(out/pk*.9)*loud
    wavfile.write(f'/tmp/{name}.wav',SR,(out*32767).astype(np.int16)); subprocess.run(['ffmpeg','-y','-v','error','-i',f'/tmp/{name}.wav','-b:a','144k',OUT+name+'.mp3'],check=True)
    print(name,round(L/SR,1),'s rms',round(20*np.log10(out.std()),1),{k:round(20*np.log10(np.sqrt((v[:L]**2).mean())),1) for k,v in bus.items()})
