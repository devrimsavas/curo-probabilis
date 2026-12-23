# The Beaked Doctor, second playing: real CC0 instrument recordings (VCSL, VSCO 2 CE), notes joined, soft entrances
import numpy as np, pickle
from scipy.signal import lfilter, butter, sosfilt, fftconvolve, resample_poly
from scipy.io import wavfile
SR=44100; rng=np.random.default_rng(8); S=pickle.load(open('/tmp/t/music/s.pkl','rb'))
NOTE={'C':60,'D':62,'E':64,'F':65,'G':67,'A':69,'B':71,'c':72,'d':74,'e':76}
P=lambda s:[(NOTE[t[0]],float(t[1:])) for t in s.split()]
A1=P("D2 E1 F2 G1 A3 A2 B1 c2 B1 A2 G1 A6"); A2=P("A2 G1 F2 E1 F2 G1 E3 D2 E1 F1 E1 C1 D6")
B1=P("d3 d2 c1 B2 c1 A3 c2 B1 A2 G1 F2 G1 A3"); B2=P("d2 e1 c2 A1 B1 A1 G1 A3 F2 E1 D1 E1 C1 D6")
RA=[38,38,36,38,38,36,36,38]; RB=[38,43,36,38,38,43,36,38]
# breathing time: every phrase leans back a little at its end
e=np.arange(60*6+60); b8=(e//6)%8; pos=e%6
slow=1+.05*((b8==3)&(pos>2))+np.where(b8==7,.05+.025*pos,0)+.03*((b8==0)&(pos<2))
clock=np.concatenate([[0],np.cumsum(.272*slow)]); T=lambda x:np.interp(x,np.arange(len(clock)),clock)
L=int(T(360)*SR); N=L+7*SR; bus={}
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
comp(0,[38]*4,.55)
for b,(x,y,r) in((4,(A1,A2,RA)),(12,(A1,A2,RA)),(20,(B1,B2,RB)),(28,(A1,A2,RA)),(36,(A1,A2,RA)),(44,(B1,B2,RB)),(52,(B1,B2,RB))):
    q={4:.95,12:.85,20:.6,28:.5,36:.5,44:.55,52:.9}[b]; harpline(b,x,q); harpline(b+4,y,q); comp(b,r,.5 if b<52 else .42)
two=lambda bar,x,y,k,v,*a,**w:(line(k,bar*6,x,v,*a,**w),line(k,bar*6+24,y,v,*a,**w))
REC=(0,.2,.07,.16); VL=(0,.34,.10,.35); HI=(12,.2,.07,.16)
two(12,A1,A2,'ten',.34,*REC); two(20,B1,B2,'ten',.55,*REC)
c1=[(69,6),(71,6),(67,6),(69,6)]; c2=[(69,6),(67,6),(64,6),(62,6)]
two(20,c1,c2,'vln',.26,*VL,lpf=5000)
two(28,A1,A2,'vln',.62,*VL,lpf=6500); two(36,A1,A2,'vln',.55,*VL,lpf=6500); two(36,A1,A2,'alt',.20,*HI,lpf=6000)
two(44,B1,B2,'vln',.62,*VL,lpf=6500); two(44,B1,B2,'ten',.42,*REC)
line('vln',52*6,[(62,18)],.24,*VL,lpf=4500,arc=(1,.7,0)); line('ten',56*6,B2,.32,*REC)
for bar in range(18,54): drum(bar,np.interp(bar,[18,28,44,50,54],[.10,.42,.5,.42,.06]))
# drone: celli re-bowed under each other, no seam to be heard; it wraps round the loop
tot=L/SR; seg=tot/round(tot/4.6)
for m,v,p in((38,.5,-.35),(45,.42,.35),(50,.22,-.1)):
    for i in range(round(tot/seg)):
        x=samp('cel',m,seg*1.5,.15); n=len(x); f=int(seg*.5*SR); w=np.ones(n); w[:f]=np.sin(np.linspace(0,np.pi/2,f)); w[-f:]*=np.cos(np.linspace(0,np.pi/2,f))
        t=i*seg+(0 if m==38 else seg*.5 if m==45 else seg*.25); x=lp(x*w[:,None],2600)*v
        k=int(t*SR); y=bus.setdefault('drone',np.zeros((N,2))); idx=(k+np.arange(n))%L; g=np.interp((idx/SR)/tot*60,[0,8,20,30,48,54,60],[.42,.42,.6,.95,1,.6,.42]); y[idx]+=x*g[:,None]*[1-p*.4,1+p*.4]
mix=sum(bus[k]*g for k,g in dict(harp=1,ten=1.9,alt=1.7,vln=1.6,drone=.36,drum=.42).items())
mix=sosfilt(butter(2,32/(SR/2),'high',output='sos'),mix,axis=0)
# a stone room
n=int(SR*2.8); t=np.arange(n)/SR; ir=np.zeros((n,2))
for lo,hi,rt in((120,500,2.3),(500,2000,1.9),(2000,6000,1.1)): ir+=sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos'),rng.normal(size=(n,2)),axis=0)*np.exp(-6.9*t/rt)[:,None]
ir*=np.clip(t/.03,0,1)[:,None]; ir=np.concatenate([np.zeros((int(.018*SR),2)),ir]); ir/=np.sqrt((ir**2).sum(0))
mix+=.36*np.stack([fftconvolve(mix[:,c],ir[:,c])[:N] for c in(0,1)],1)
out=mix[:L].copy(); out[:N-L]+=mix[L:]
env=np.sqrt(np.convolve((out**2).mean(1)[::50],np.ones(882)/882,'same')); g=(np.maximum(env,1e-5)/env.max())**-.18; out*=np.interp(np.arange(L),np.arange(len(g))*50,g)[:,None]
pk=np.percentile(np.abs(out),99.97); out=np.tanh(out/pk*.9)*.8
wavfile.write('/tmp/t/music/song2.wav',SR,(out*32767).astype(np.int16)); print(round(L/SR,1),'s')
for k,v in bus.items(): print(k,'dB',round(20*np.log10(np.sqrt((v[:L]**2).mean())),1))
sec=[20*np.log10(np.sqrt((out[int(T(b*6)*SR):int(T(b*6+24)*SR)]**2).mean())) for b in range(0,60,4)]; print('per 4 bars',np.round(sec,1))
print('seam',np.abs(out[0]-out[-1]).max(),np.abs(np.diff(out[:SR],axis=0)).max())
def noise(a): # quietest-moment hiss above 7k relative to the music
    h=sosfilt(butter(4,7000/(SR/2),'high',output='sos'),a[:,0]); return 20*np.log10(h.std()/a[:,0].std())
print('hiss share',round(noise(out),1))
