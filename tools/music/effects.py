# Small sounds: knock, page, coin, bells, magic, the fire under the cauldron, the night wind.
# Recordings: VCSL and VSCO 2 CE (both CC0); fire, bubbles, wind and page are made here from noise.
import glob
from band import *
rng=np.random.default_rng(2); R='/tmp/t/music/lib/'
def rd(g):
    p=sorted(glob.glob(R+g))[0]; return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def trim(x): return x[max(0,np.argmax(np.abs(x).max(1)>.03*np.abs(x).max())-100):]
def cut(x,sec,fade=.5): x=trim(x)[:int(sec*SR)].copy(); f=int(min(fade*SR,len(x))); x[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]**2; return x
def save(n,x,pk=.6,rate='96k'): x=x/np.abs(x).max()*pk; wavfile.write('/tmp/x.wav',SR,(x*32767).astype(np.int16)); subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/x.wav','-b:a',rate,OUT+n+'.mp3'],check=True)
def mixin(y,t,x,v=1.): i=int(t*SR); x=x[:len(y)-i]; y[i:i+len(x)]+=x*v
def shift(x,semi): r=2**(semi/12); q=np.arange(int((len(x)-2)/r))*r; return np.stack([np.interp(q,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
def hall(x,rt=1.8,wet=.3,tail=1.5):
    n=int(rt*SR); ir=sosfilt(butter(1,[250/(SR/2),4000/(SR/2)],'band',output='sos'),rng.normal(size=(n,2)),axis=0)*np.exp(-6.9*np.arange(n)/SR/rt)[:,None]; ir/=np.sqrt((ir**2).sum(0))
    x=np.concatenate([x,np.zeros((int(tail*SR),2))]); y=x+wet*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1); f=int(.4*SR); y[-f:]*=np.linspace(1,0,f)[:,None]; return y
band=lambda x,a,b,o=2: sosfilt(butter(o,[a/(SR/2),b/(SR/2)],'band',output='sos'),x,axis=0)
V='VCSL/Idiophones/Struck Idiophones/'
hc=lambda n: rd(f'VCSL/Idiophones/*/Hand Chimes/sus_{n}_r01_main.wav')

d=S['drum']['HDrumS_HitMuted_v3_rr1_Sum.wav']; y=np.zeros((int(1.5*SR),2)); [mixin(y,t,d[:int(.8*SR)],v) for t,v in((0,1),(.27,.8),(.54,.95))]; save('knock',hall(y,1.2,.2,.6),.8)
def swish(l,f): n=int(l*SR); return band(rng.normal(size=(n,2)),f,f*3.2)*(np.sin(np.pi*np.linspace(0,1,n)**.6)**2)[:,None]
y=np.zeros((int(.5*SR),2)); mixin(y,0,swish(.32,1400)); mixin(y,.26,swish(.14,2600),.6); save('page',y,.4)
c=cut(rd('VSCO-2-CE/VSCO 1 Percussion/varMetal/triangle/2/*.wav'),.6); c*=np.exp(-np.arange(len(c))/SR/.12)[:,None]; y=np.zeros((int(.8*SR),2)); mixin(y,0,c); mixin(y,.09,c,.7); save('coin',y,.45)
def harpn(m,l=1.6):
    base,x,_=min(S['harpf'],key=lambda s:abs(s[0]-m)); return cut(shift(x,m-base),l,.6)
for n,m in dict(honey=62,snow=74,willow=57,vinegar=71,garlic=60,pepper=76,thyme=69,salt=65).items(): save('note-'+n,harpn(m),.55)
# touching a scroll or a ribbon: a small bell with a breath of dust
y=np.zeros((int(1.1*SR),2)); mixin(y,0,cut(hc('D5'),1.1),1); mixin(y,.06,cut(hc('A#5'),1)*.0+cut(shift(hc('A4'),12),1),.5); mixin(y,0,swish(.3,2500),.05*np.abs(y).max()/.5); save('charm',hall(y,1.4,.35,.8),.4)
# the ring floats on the brew: harp runs up into the wind chimes
y=np.zeros((int(3*SR),2)); [mixin(y,i*.07,harpn(m,1.8)/np.abs(harpn(m,1.8)).max(),.35+.04*i) for i,m in enumerate((62,65,69,72,74,77,81))]; w=cut(rd('VCSL/Idiophones/*/Mark Trees/*/windchimes_fastAsc1.wav'),2.4,1.2); mixin(y,.25,w/np.abs(w).max(),.45); save('ring',hall(y,2.2,.35,1),.6)
# good news, bad news
y=np.zeros((int(2.6*SR),2)); [mixin(y,i*.16,cut(hc(n),2,1)/.2,.8) for i,n in enumerate(('D4','A4','D5'))]; save('cured',hall(y),.55)
y=np.zeros((int(2.6*SR),2)); mixin(y,0,cut(hc('D3'),2.2,1)); mixin(y,.22,cut(shift(hc('D3'),-1),2.2,1),.9); save('uncured',hall(y),.55)
# the evening bell of the city, from far away
b=lp(cut(rd('VCSL/Idiophones/*/Tubular Bells 1/chimes_D3_pp_rr3.wav'),5,2.5),1500); y=np.zeros((int(7*SR),2)); mixin(y,0,b); mixin(y,1.9,b,.8); save('evening',hall(y,3,.7,1.5),.5)
# loops: they fold their tail over their head
def loop(n,make,sec,pk,over=1.):
    x=make(int((sec+over)*SR)); f=int(over*SR); u=np.linspace(0,np.pi/2,f)[:,None]; y=x[:-f].copy(); y[:f]=y[:f]*np.sin(u)+x[-f:]*np.cos(u); save(n,y,pk,'112k')
def fire(n):
    t=np.arange(n)/SR; low=band(rng.normal(size=(n,2)),45,260); low*=(1+.35*np.interp(t,np.arange(0,40,.35),rng.normal(size=len(np.arange(0,40,.35)))))[:,None]; y=low/np.abs(low).max()*.35+band(rng.normal(size=(n,2)),900,4500,1)*.012
    for _ in range(int(n/SR*9)):                      # crackle
        i=rng.integers(0,n-3000); l=rng.integers(150,900); p=rng.uniform(.25,.75); s=band(rng.normal(size=(l,1)),rng.uniform(900,2500),rng.uniform(4000,9000),1)*np.exp(-np.arange(l)/l*5)[:,None]; s/=np.abs(s).max(); y[i:i+l]+=s*[p,1-p]*rng.gamma(1.2,.28)
    return y
def bubbles(n):
    y=np.zeros((n,2))
    for _ in range(int(n/SR*7)):
        l=int(rng.uniform(.04,.11)*SR); i=rng.integers(0,n-l); f=rng.uniform(170,520); t=np.arange(l)/SR; p=rng.uniform(.3,.7); s=np.sin(2*np.pi*(f*t+f*rng.uniform(3,8)*t*t))*np.sin(np.pi*np.linspace(0,1,l))**1.5; y[i:i+l]+=s[:,None]*[p,1-p]*rng.uniform(.15,.6)
    return lp(y,1800)
loop('fire',lambda n:fire(n)+bubbles(n)*.45,11,.6)
def wind(n):
    t=np.arange(n)/SR; k=np.arange(0,60,1.3); y=np.zeros((n,2))
    for a,b_ in((180,420),(420,800),(800,1300)): y+=band(rng.normal(size=(n,2)),a,b_)*np.clip(np.interp(t,k,rng.uniform(.1,1,len(k))),0,1)[:,None]*(300/b_)
    return y
loop('wind',wind,16,.4,2.5)
