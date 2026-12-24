# The three tunes of the game. python3 songs.py [name]
import sys; from band import *; import band
def two(k,bar,x,y,v,*a,**w): line(k,bar*6,x,v,*a,**w); line(k,bar*6+24,y,v,*a,**w)
REC=(0,.2,.07,.16); VL=(0,.34,.10,.35); HI=(12,.2,.07,.16); CEL=(-12,-.25,.12,.2)

def beaked_doctor():   # title and morning: bar form A A B, D dorian
    begin(60,.272)
    A1=P("D2 E1 F2 G1 A3 A2 B1 c2 B1 A2 G1 A6"); A2=P("A2 G1 F2 E1 F2 G1 E3 D2 E1 F1 E1 C1 D6")
    B1=P("d3 d2 c1 B2 c1 A3 c2 B1 A2 G1 F2 G1 A3"); B2=P("d2 e1 c2 A1 B1 A1 G1 A3 F2 E1 D1 E1 C1 D6")
    RA=[38,38,36,38,38,36,36,38]; RB=[38,43,36,38,38,43,36,38]; comp(0,[38]*4,.75)
    for b,(x,y,r) in((4,(A1,A2,RA)),(12,(A1,A2,RA)),(20,(B1,B2,RB)),(28,(A1,A2,RA)),(36,(A1,A2,RA)),(44,(B1,B2,RB)),(52,(B1,B2,RB))):
        q={4:.95,12:.85,20:.6,28:.5,36:.5,44:.55,52:.9}[b]; harpline(b,x,q); harpline(b+4,y,q); comp(b,r,.5 if b<52 else .42)
    two('ten',12,A1,A2,.34,*REC); two('ten',20,B1,B2,.55,*REC)
    two('vln',20,[(69,6),(71,6),(67,6),(69,6)],[(69,6),(67,6),(64,6),(62,6)],.26,*VL,lpf=5000)
    two('vln',28,A1,A2,.62,*VL,lpf=6500); two('vln',36,A1,A2,.55,*VL,lpf=6500); two('alt',36,A1,A2,.20,*HI,lpf=6000)
    two('vln',44,B1,B2,.62,*VL,lpf=6500); two('ten',44,B1,B2,.42,*REC)
    line('vln',52*6,[(62,18)],.24,*VL,lpf=4500,arc=(1,.7,0)); line('ten',56*6,B2,.32,*REC)
    for bar in range(18,54): drum(bar,np.interp(bar,[18,28,44,50,54],[.10,.42,.5,.42,.06]))
    drone(((38,.5,-.35),(45,.42,.35),(50,.22,-.1)),([0,8,20,30,48,54,60],[.42,.42,.6,.95,1,.6,.42]))
    finish('the-beaked-doctor',dict(harp=1,ten=1.9,alt=1.7,vln=1.6,drone=.36,drum=.42))

def candle_hours():    # the caller, the notebook, the book: slow, D aeolian
    begin(42,.37,.07)
    p1=P("A5 b1 A3 G1 F2 E4 F1 G1 A6"); p2=P("G3 F1 E2 F3 E1 D2 C4 D1 E1 D6"); p3=P("d4 c1 b1 A4 G2 b3 A1 G2 A6"); p4=P("F3 G1 A2 G3 F1 E2 D2 E1 F1 E1 C1 D6")
    r1=[38,41,36,45]; r2=[43,41,36,38]; r3=[38,41,43,45]; r4=[41,43,38,38]
    comp(0,[38,38],.8); two('ten',18,p3,p4,.6,*REC)
    for b,x,r,q in((2,p1,r1,.95),(6,p2,r2,.95),(10,p1,r1,.4),(14,p2,r2,.4),(26,p1,r1,.35),(30,p2,r2,.35),(34,p4,r4,.85)):
        harpline(b,x,q); comp(b,r,.55)
    comp(18,r3+r4,.5); comp(38,[43,41,36,38],.6)
    two('ten',10,p1,p2,.6,*REC); two('vln',18,[(65,12),(67,6),(69,6)],[(65,6),(67,6),(65,6),(62,6)],.3,*VL,lpf=4200)
    two('cel',26,p1,p2,.62,*CEL,lpf=3600); line('alt',30*6,[(69,6),(69,6),(67,6),(69,6)],.22,*HI,lpf=4500)
    line('ten',38*6,P("G3 F1 E2 F3 E1 D2 C4 E2 D5"),.4,*REC)
    drone(((38,.5,-.35),(45,.4,.35)),([0,10,20,28,36,42],[.5,.6,.8,.8,.6,.5]),6.5)
    finish('candle-hours',dict(harp=1,ten=1.7,alt=1.5,vln=1.4,cel=1.2,drone=.34),room=.46)

def cauldron_dance():  # the cauldron: a skipping saltarello, D dorian
    begin(68,.183,.02)
    c1=P("D1 D1 E1 F2 E1 F1 G1 A1 A3 c1 B1 A1 G2 A1 F2 E1 E3"); c2=P("D1 D1 E1 F2 E1 F1 G1 A1 A3 c1 B1 A1 G2 E1 D6")
    c3=P("d2 c1 B2 A1 B1 c1 d1 A3 c2 B1 A2 G1 A1 G1 F1 E3"); c4=P("d2 c1 B2 A1 G1 A1 B1 A3 F1 G1 A1 G1 F1 E1 D6")
    ra=[38,41,43,45]; rb=[38,41,43,38]; rc=[43,38,36,45]; rd=[43,43,41,38]
    def step(bar,roots,v):
        for i,r in enumerate(roots):
            for k,iv,q in((0,0,1),(2,12,.45),(3,7,.8),(5,12,.5)): harp(band.T((bar+i)*6+k),r+iv,v*q,1.3,.12)
    def tune(bar,x,v):
        t=bar*6
        for m,d in x: harp(band.T(t),m+12,v*(1 if t%3==0 else .8),1.5,-.25); t+=d
    AB=((c1,ra),(c2,rb),(c1,ra),(c2,rb),(c3,rc),(c4,rd),(c3,rc),(c4,rd))
    step(0,[38]*4,.6)
    for i,(x,r) in enumerate(AB): tune(4+4*i,x,.8); step(4+4*i,r,.55)
    for i,(x,r) in enumerate(AB): b=36+4*i; step(b,r,.6); line('alt',b*6,x,.34,12,.15,.045,.14,(.9,1,.8),6500) if i%4<2 or i>5 else line('vln',b*6,x,.6,0,-.2,.05,.3,(.9,1,.8),6500); tune(b,x,.32)
    for i in(4,5,6,7): line('ten',(4+4*i)*6,AB[i][0],.5,0,.2,.045,.15,(.9,1,.8))
    for bar in range(68):
        v=np.interp(bar,[0,4,20,36,60,67],[.2,.3,.42,.6,.6,.2]); drum(bar,v)
        for k in(2,5): x=band.S['drum']['HDrumS_HitMuted_v3_rr1_Sum.wav']; put('drum',band.T(bar*6+k),lp(x/np.abs(x).max(),1600)*v*.3*rng.uniform(.8,1),-.2)
    drone(((38,.5,-.3),(45,.42,.3)),([0,20,40,60,68],[.5,.6,.9,.8,.5]),3.4)
    finish('cauldron-dance',dict(harp=1,alt=1.5,ten=1.5,vln=1.5,drone=.3,drum=.4),room=.26)

if __name__=='__main__':
    for f in(beaked_doctor,candle_hours,cauldron_dance):
        if len(sys.argv)<2 or sys.argv[1] in f.__name__: f()
