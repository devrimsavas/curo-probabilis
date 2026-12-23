import numpy as np, subprocess, glob, re, os, pickle
SR=44100; R='/tmp/t/music/lib/'
def rd(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).astype(float)
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pitch(x,pc):
    m=x.mean(1); pk=np.abs(m).argmax(); s=m[pk+4000:pk+4000+32768] if len(m)>pk+37000 else m[-33000:]
    F=np.abs(np.fft.rfft(s*np.hanning(len(s)),1<<18)); f=np.fft.rfftfreq(1<<18,1/SR); best=None
    for md in range(24+pc,100,12):      # which octave, scored by harmonics present
        for c in np.linspace(-.6,.6,49):
            f0=440*2**((md+c-69)/12); k=np.arange(1,9); idx=np.round(k*f0/f[1]).astype(int); odd=np.round((k-.5)*f0/f[1]).astype(int)
            sc=(np.sqrt(F[idx])/k**.4).sum()-.9*(np.sqrt(F[odd])/k**.4).sum()
            if best is None or sc>best[0]: best=(sc,md+c)
    return best[1]
S={}
for k,g in {'harp':'VCSL/Chordophones/*/Folk Harp/*_v2_*.wav','harpf':'VCSL/Chordophones/*/Folk Harp/*_v3_*.wav','ten':'VCSL/Aerophones/*/Baroque Tenor*/SusVib/*.wav','alt':'VCSL/Aerophones/*/Baroque Alto*/SusVib/*.wav','psal':'VCSL/Chordophones/*/Psalt*/LongBow/*.wav','vln':'VSCO-2-CE/Strings/Solo Violin/Arco Vib/*_p.wav','cel':'VSCO-2-CE/Strings/Cello Section/susvib/*v1_1.wav'}.items():
    S[k]=[]
    for p in sorted(glob.glob(R+g)):
        n=re.search(r'_([A-G])(#?)(\d)[_.]',os.path.basename(p)); x=rd(p); a=np.abs(x).max(1); st=np.argmax(a>a.max()*.03); x=x[max(0,st-200):]
        md=pitch(x,(PC[n[1]]+(n[2]=='#'))%12); mid=x[int(.3*SR):int(1.3*SR)] if k not in('harp','harpf') else x[:SR//2]
        S[k].append((md,x,np.sqrt((mid**2).mean())+1e-9)); print(k,n[0],round(md,2),round(len(x)/SR,1),'s',round(20*np.log10(S[k][-1][2]),1))
S['drum']={os.path.basename(p):rd(p) for p in sorted(glob.glob(R+'VCSL/Membranophones/*/Frame Drum/*.wav'))}
for k,x in S['drum'].items(): print(k,round(len(x)/SR,2),round(np.abs(x).max(),2),round(float(np.fft.rfftfreq(1<<17,1/SR)[np.abs(np.fft.rfft(x.mean(1),1<<17)).argmax()])))
pickle.dump(S,open('/tmp/t/music/s.pkl','wb'))
