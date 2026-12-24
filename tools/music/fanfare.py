# The King's trumpets: three natural trumpets and a drum, for the end of the game.
# Recordings: VSCO 2 CE, solo trumpet and bass drum (CC0).
import glob,re,sys
from band import *
R='/tmp/t/music/lib/VSCO-2-CE/'; PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def tune(x,near):   # true pitch, near the one in the file name
    s=x[int(.12*SR):int(.12*SR)+24000].mean(1); F=np.abs(np.fft.rfft(s*np.hanning(len(s)),1<<18)); f=np.fft.rfftfreq(1<<18,1/SR); c=np.arange(near-1,near+1,.02)
    return c[np.argmax([sum(np.log(F[int(round(440*2**((m-69)/12)*k/f[1]))]+1e-6) for k in range(1,7)) for m in c])]
def octave(x,pc):
    s=x[int(.12*SR):int(.12*SR)+24000].mean(1); a=np.correlate(s,s,'full')[len(s)-1:]; lo=int(SR/1400); i=lo+np.argmax(a[lo:int(SR/140)]); m=69+12*np.log2(SR/i/440); return m
B={}
for k in('sus','stac'):
    B[k]=[]
    for p in sorted(glob.glob(R+f'Brass/Trumpet/{k}/*.wav')):
        n=re.search(r'_([A-G])(#?)(\d)_v',p); lab=PC[n[1]]+(n[2]=='#')+12*(int(n[3])+2); x=rd(p); a=np.abs(x).max(1); x=x[max(0,np.argmax(a>a.max()*.04)-200):]
        B[k].append((tune(x,lab),x,np.sqrt((x[:int(.3*SR)]**2).mean()))); print(k,n[0],lab,round(octave(x,0),1),round(B[k][-1][0],2),round(len(x)/SR,2))
def tr(m,sec,v,cents=0):
    b,x,r=min(B['sus' if sec>.3 else 'stac'],key=lambda s:abs(s[0]-m)); q=2**((m-b+cents/100)/12); n=int(min(sec+.12,(len(x)-2)/SR/q)*SR); p=np.arange(n)*q; y=np.stack([np.interp(p,np.arange(len(x)),x[:,c]) for c in(0,1)],1)/r*.1*v; f=min(n,int(.12*SR)); y[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]**2; return y
N_=int(7.2*SR); y=np.zeros((N_,2)); q=.5   # one beat
def put_(t,x,pan): i=int(max(0,t)*SR); x=x[:N_-i]; y[i:i+len(x)]+=x*[1-pan,1+pan]
#          beat, length, top, middle, low
TUNE=[(0,.33,74,69,62),(.33,.33,74,69,62),(.67,.33,74,69,62),(1,1,78,74,62),(2,.5,74,69,62),(2.5,.5,78,74,66),(3,1,81,78,69),(4,.33,78,74,66),(4.33,.33,78,74,66),(4.67,.33,78,74,66),(5,.75,79,74,67),(5.75,.25,78,74,66),(6,.75,76,73,69),(6.75,.25,78,74,69),(7,3.6,81,78,69)]
for b,l,*ms in TUNE:
    for i,m in enumerate(ms): put_(.05+b*q+rng.normal(0,.007),tr(m,l*q*(.86 if l<1 else .97),(1,.72,.75)[i],rng.normal(0,4)),(-.25,.3,0)[i])
dr=rd(sorted(glob.glob(R+'Percussion/BDrumNewhit_v7*'))[0]); dr=dr[max(0,np.argmax(np.abs(dr).max(1)>.03)-100):]; dr/=np.abs(dr).max()
for b,v in [(1,.8),(2.5,.45),(3,.8),(5,.7),(6,.7),(7,1)]+[(7+i*.125,.2+.018*i) for i in range(2,20)]+[(9.6,1)]: put_(.05+b*q,dr[:int(1.6*SR)]*v*.42,0)
n=int(2.4*SR); ir=sosfilt(butter(1,[250/(SR/2),5000/(SR/2)],'band',output='sos'),rng.normal(size=(n,2)),axis=0)*np.exp(-6.9*np.arange(n)/SR/2.4)[:,None]; ir/=np.sqrt((ir**2).sum(0))
y=lp(y,8000); y+=.3*np.stack([fftconvolve(y[:,c],ir[:,c])[:N_] for c in(0,1)],1); y[-int(.8*SR):]*=np.linspace(1,0,int(.8*SR))[:,None]; y=np.tanh(y/np.abs(y).max()*1.3); y/=np.abs(y).max()
wavfile.write('/tmp/x.wav',SR,(y*.72*32767).astype(np.int16)); subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/x.wav','-b:a','128k',OUT+'fanfare.mp3'],check=True)
seg=[(round(i*.5,1),round(20*np.log10(np.sqrt((y[int(i*.5*SR):int((i*.5+.5)*SR)]**2).mean())+1e-6),1)) for i in range(14)]; print(seg)
