# Small sounds: knock, page, coin and one harp note for every ingredient (CC0 recordings: VCSL, VSCO 2 CE)
import numpy as np, pickle, subprocess, glob
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=44100; S=pickle.load(open('/tmp/t/music/s.pkl','rb')); O='/home/claude/curo-probabilis/public/sound/'; rng=np.random.default_rng(2)
def save(n,x,pk=.6):
    x=x/np.abs(x).max()*pk; f=min(len(x),2500); x[-f:]*=np.linspace(1,0,f)[:,None]; wavfile.write('/tmp/x.wav',SR,(x*32767).astype(np.int16)); subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/x.wav','-b:a','96k',O+n+'.mp3'],check=True)
d=S['drum']['HDrumS_HitMuted_v3_rr1_Sum.wav']; k=np.zeros((int(1.5*SR),2))
for t,v in((0,1),(.27,.8),(.54,.95)): i=int(t*SR); x=d[:int(.8*SR)]; k[i:i+len(x)]+=x*v
save('knock',k)
def swish(t0,l,f): n=int(l*SR); t=np.linspace(0,1,n); return sosfilt(butter(2,[f/(SR/2),f*3.2/(SR/2)],'band',output='sos'),rng.normal(size=(n,2)),axis=0)*(np.sin(np.pi*t**.6)**2)[:,None]
p=np.zeros((int(.5*SR),2)); a=swish(0,.32,1400); p[:len(a)]+=a; b=swish(0,.14,2600); p[int(.26*SR):int(.26*SR)+len(b)]+=b*.6; save('page',p,.3)
tri=subprocess.run(['ffmpeg','-v','error','-i',sorted(glob.glob('/tmp/t/music/lib/VSCO-2-CE/VSCO 1 Percussion/varMetal/triangle/2/*.wav'))[0],'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout
c=np.frombuffer(tri,np.float32).reshape(-1,2).astype(float); s=np.argmax(np.abs(c).max(1)>.1*np.abs(c).max()); c=c[s:s+int(.6*SR)]*np.exp(-np.arange(int(.6*SR))/SR/.12)[:len(c),None]
k=np.zeros((int(.8*SR),2)); k[:len(c)]+=c; j=int(.09*SR); k[j:j+len(c)]+=c[:len(k)-j]*.7; save('coin',k,.35)
for name,m in dict(honey=62,snow=74,willow=57,vinegar=71,garlic=60,pepper=76,thyme=69,salt=65).items():
    base,x,_=min(S['harpf'],key=lambda s:abs(s[0]-m)); r=2**((m-base)/12); n=int(min(1.6*SR,(len(x)-2)/r)); q=np.arange(n)*r
    y=np.stack([np.interp(q,np.arange(len(x)),x[:,c]) for c in(0,1)],1)*np.exp(-np.arange(n)/SR/.7)[:,None]; save('note-'+name,y,.45)
