import cv2,numpy as np,re,math,random
P=[(245,20),(300,16),(345,20),(360,32),(355,50),(391,73),(375,80),(340,81),(336,95),(340,115),(352,138),(375,155),(400,173),(415,190),(419,215),(419,300),(420,370),(427,480),(435,600),(443,700),(446,739),(420,743),(400,749),(383,748),(382,770),(370,783),(330,783),(290,782),(290,774),(318,768),(328,758),(300,755),(250,760),(221,761),(221,785),(212,799),(195,798),(170,804),(130,806),(127,797),(160,785),(165,757),(167,740),(178,640),(190,560),(200,490),(210,430),(222,345),(205,375),(180,395),(165,405),(155,430),(137,457),(128,457),(118,425),(115,400),(107,403),(98,412),(85,402),(75,392),(67,376),(58,371),(72,373),(80,366),(112,366),(110,357),(120,346),(133,347),(145,325),(163,302),(175,275),(192,250),(202,220),(225,195),(250,178),(266,155),(268,140),(255,132),(250,118),(240,113),(215,115),(183,127),(190,112),(210,92),(240,77),(255,68),(245,65),(212,63),(218,57),(250,47),(247,38)]
g=cv2.imread('/mnt/user-data/uploads/a8846c8c-image.png',0)[:830,:460]; S=3
g=cv2.resize(g,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4).astype(float)
ink=np.clip((178-g)*255/95,0,255).astype(np.uint8)
m=np.zeros(ink.shape,np.uint8); cv2.fillPoly(m,[np.array(P)*S],255,cv2.LINE_AA); m=cv2.GaussianBlur(m,(0,0),1.2)
o=np.zeros(ink.shape+(4,),np.uint8); paper=np.array([190,226,243.]); dark=np.array([10,18,29.])
k=ink[...,None]/255; o[...,:3]=paper*(1-k)+dark*k; o[...,3]=m; cv2.imwrite('doctor.png',o)
exec(open('g.py').read().split("W,H=500,560")[0].split("cv2.imwrite('wood.png',f)")[1])
sil='M'+'L'.join(f'{x} {y}' for x,y in P)+'Z'; al=arch(70,64,360,610,.36); ai=arch(88,90,324,584,.35)
flask=f'<g transform="translate(36 150) rotate(-15)"><circle r=62 fill="#ff5a00" opacity=.16 /><circle r=44 fill="#ffb000" opacity=.35 /><path d="M-9-44H9M-7-42V-20C-34-10-34 28 0 28S34-10 7-20V-42" fill="#f6e6c0" stroke="{INK}" stroke-width=5 /><path d="M-23 2Q-10-5 0 2T23 2C22 20 12 25 0 25S-22 20-23 2Z" fill="{RED}"/><circle cx=-8 cy=11 r=3 fill="#ffd34d"/><circle cx=7 cy=16 r=2.4 fill="#ffd34d"/></g>'
PAP='#f0ddb0'
niche=f'''<svg viewBox="0 0 500 730" style="display:block;width:500px;margin:14px auto 0;overflow:visible"><defs><clipPath id=k><path d="{ai}"/></clipPath><pattern id=h width=9 height=7 patternUnits=userSpaceOnUse><path d="M0 1.5H9" stroke="{INK}" stroke-width=1.7 /></pattern></defs>
{pinn(28,50,690)}{pinn(472,50,690)}
<path d="M50 330C50 170 160 100 250 14C340 100 450 170 450 330" fill="#e6cf9c" stroke="{INK}" stroke-width=6 /><path d="M250-14V16M238-3H262" stroke="{INK}" stroke-width=7 />
{''.join(f'<path d="M{250-s*t[0]} {t[1]}q{-s*4}-16 {-s*20}-13q{s*2} 12 {s*13} 19" fill="{INK}"/>' for s in(1,-1) for t in((40,54),(92,100),(142,146),(178,196)))}
<path d="{al}" fill="{RED}" stroke="{INK}" stroke-width=5 /><path d="{ai}" fill="#e6cf9c" stroke="{INK}" stroke-width=5 />
<g clip-path=url(#k)><rect x=80 y=60 width=340 height=620 fill=url(#h) opacity=.75 />
{''.join(f'<path d="M250 236L{250+600*math.cos(q*math.pi/12+.06)} {236+600*math.sin(q*math.pi/12+.06)}L{250+600*math.cos(q*math.pi/12+.19)} {236+600*math.sin(q*math.pi/12+.19)}Z" fill="#e6cf9c"/>' for q in range(24))}
<path d="M80 640Q250 606 420 644V690H80Z" fill="{INK}"/></g>
<circle cx=250 cy=226 r=112 fill="{GOLD}" stroke="{INK}" stroke-width=5 /><circle cx=250 cy=226 r=100 fill=none stroke="{INK}" stroke-width=2.5 stroke-dasharray="3 8"/>
<g stroke-linejoin=round stroke-linecap=round>
<path d="M206 650L150 676Q190 684 226 668ZM294 650L350 676Q310 684 274 668Z" fill="{RED}" stroke="{INK}" stroke-width=5 />
<path d="M250 300C198 306 166 330 160 380C152 460 140 560 114 652Q150 672 184 655Q218 672 250 658Q282 672 316 655Q350 672 386 652C360 560 348 460 340 380C334 330 302 306 250 300Z" fill="{INK}" stroke="{INK}" stroke-width=6 />
<path d="M236 340H264L304 654Q276 668 250 656Q224 668 196 654Z" fill="{RED}" stroke="{GOLD}" stroke-width=9 /><path d="M236 340H264L304 654Q276 668 250 656Q224 668 196 654Z" fill=none stroke="{INK}" stroke-width=2.5 />
<path d="M250 380L240 650M250 380L262 650M246 470L222 650M255 470L281 650" stroke="{INK}" stroke-width=4 fill=none />
<path d="M168 470L136 640M180 500L156 646M190 540L174 648M332 470L364 640M320 500L344 646M310 540L326 648M166 420L158 452M334 420L342 452" stroke="{PAP}" stroke-width=3.4 fill=none /><path d="M150 560l-9 34M350 560l9 34M174 580l-6 34M326 580l6 34" stroke="{PAP}" stroke-width=6 />
<path d="M182 336C166 372 146 392 100 398L112 486Q128 470 138 482Q150 462 164 468C190 452 206 424 214 384Z" fill="{BLUE}" stroke="{INK}" stroke-width=5 /><path d="M100 398L112 486Q128 470 138 482Q150 462 164 468" fill=none stroke="{GOLD}" stroke-width=6 /><path d="M186 372Q168 410 138 424M196 392Q180 432 150 446M178 352Q166 376 150 386" stroke="{INK}" stroke-width=3.5 fill=none />
<path d="M96 400C90 384 90 366 98 354L106 366L112 350L119 366L128 354C138 366 136 386 128 400Z" fill="{PAP}" stroke="{INK}" stroke-width=4 /><path d="M106 368V384M119 368V384" stroke="{INK}" stroke-width=2.6 />
<circle cx=112 cy=328 r=52 fill="#ff5a00" opacity=.18 /><circle cx=112 cy=328 r=38 fill="#ffb000" opacity=.35 />
<path d="M103 288H121M105 290V308C80 318 82 358 112 358S144 318 119 308V290" fill="#f6e6c0" stroke="{INK}" stroke-width=5 /><path d="M89 332Q100 325 112 332T135 332C135 348 124 355 112 355S89 348 89 332Z" fill="{RED}"/><circle cx=104 cy=342 r=3 fill="#ffd34d"/><circle cx=119 cy=345 r=2.5 fill="#ffd34d"/><path d="M112 282c-8-9 7-13 0-24s6-12 1-20" stroke="{RED}" stroke-width=4 fill=none />
<g transform="rotate(-9 250 470)"><rect x=214 y=420 width=74 height=96 fill="{GOLD}" stroke="{INK}" stroke-width=5 /><path d="M224 420V516" stroke="{INK}" stroke-width=3.5 /><circle cx=256 cy=468 r=19 fill=none stroke="{INK}" stroke-width=4 /><path d="M256 449L272 478H240Z" fill="{RED}" stroke="{INK}" stroke-width=3 /><path d="M288 428h7v84h-7" fill="{PAP}" stroke="{INK}" stroke-width=3 /></g>
<path d="M318 336C338 372 352 420 338 462C330 484 310 492 290 488L284 520Q300 512 306 524Q322 508 336 520C362 490 372 430 352 376Z" fill="{BLUE}" stroke="{INK}" stroke-width=5 /><path d="M290 488L284 520Q300 512 306 524Q322 508 336 520" fill=none stroke="{GOLD}" stroke-width=6 /><path d="M334 380Q352 430 336 474M344 400Q358 446 340 492" stroke="{INK}" stroke-width=3.5 fill=none />
<path d="M292 490C276 492 264 486 254 480M292 500C276 504 262 500 252 493M290 510C276 516 264 512 256 506" stroke="{INK}" stroke-width=13 fill=none /><path d="M292 490C276 492 264 486 254 480M292 500C276 504 262 500 252 493M290 510C276 516 264 512 256 506" stroke="{PAP}" stroke-width=6.5 fill=none />
<path d="M250 262C204 272 170 300 158 350L178 362L194 352L212 370L230 358L250 374L270 358L288 370L306 352L322 362L342 350C330 300 296 272 250 262Z" fill="{BLUE}" stroke="{INK}" stroke-width=5 /><path d="M158 350L178 362L194 352L212 370L230 358L250 374L270 358L288 370L306 352L322 362L342 350" fill=none stroke="{GOLD}" stroke-width=6 /><path d="M190 312L180 340M212 304L208 346M288 304L292 346M310 312L320 340M250 312V352" stroke="{INK}" stroke-width=4 />
<path d="M200 298C202 276 206 262 204 240C200 184 224 146 268 138C292 128 318 112 352 128C330 130 318 144 314 160C326 190 318 236 312 262C310 280 316 292 306 302Q252 316 200 298Z" fill="{BLUE}" stroke="{INK}" stroke-width=6 />
<path d="M300 172Q312 210 298 262M284 158Q300 214 284 286M330 126Q306 136 292 148" stroke="{INK}" stroke-width=4 fill=none /><path d="M200 298Q252 316 306 302" stroke="{GOLD}" stroke-width=6 fill=none />
<path d="M246 160C206 172 206 262 236 290C272 270 274 184 246 160Z" fill="{INK}" stroke="{GOLD}" stroke-width=6 />
<path d="M242 180C200 178 162 206 138 262C164 238 190 240 212 250C222 268 238 274 250 262C264 236 262 196 242 180Z" fill="{PAP}" stroke="{INK}" stroke-width=5 /><path d="M142 256C166 226 190 224 216 232C226 236 240 236 252 228" fill=none stroke="{INK}" stroke-width=4 /><path d="M182 206l9 13M170 218l9 11M194 197l9 14M206 191l8 13M218 238l-4 14M230 241l-2 22M242 238l2 22" stroke="{INK}" stroke-width=3 />
<circle cx=234 cy=206 r=17 fill="{GOLD}" stroke="{INK}" stroke-width=4 /><circle cx=234 cy=206 r=10 fill="{RED}" stroke="{INK}" stroke-width=3 /><circle cx=230 cy=202 r=3 fill="#ffd34d"/>
<path d="M316 322C316 288 336 276 342 256C346 240 364 238 370 250L390 258L370 263C370 290 358 312 346 322L362 356L336 332Z" fill="{INK}" stroke="{INK}" stroke-width=3 /><circle cx=356 cy=252 r=3 fill="{GOLD}"/><path d="M334 300Q344 296 350 282M338 312Q350 306 356 292" stroke="{PAP}" stroke-width=2.6 fill=none />
</g><path d="M10 684L-30 692L-18 712L-36 732H40V704H460V732H536L518 712L530 692L490 684Z" fill="{INK}"/><path d="M-4 662H504V716H-4Z" fill="#e6cf9c" stroke="{INK}" stroke-width=5 /><text x=250 y=698 text-anchor=middle font-family=S font-size=24 letter-spacing=1.2 fill="{INK}">FOR GOLD, AND FOR GOOD</text></svg>'''
s=open('gothic.html').read()
a=s.index('<h1 class=b>Master'); b=s.index('<div class="p r">')
s=s[:a]+f'<h1 class=b style="font-size:58px">The Beaked Doctor</h1><h2 style="margin-bottom:0"><span class=red>physician, alchemist</span>, and honest man</h2>{niche}</div>'+s[b:]
b=s.index('<div class="p r">'); cap=re.search(r'<svg class=dc.*?</svg>',s,re.S).group(0).replace('>W</text>','>Y</text>')
def row(sym,n,d,p): return f'<tr><td><svg viewBox="0 0 62 62">{sym}</svg></td><td><b>{n}</b><br><i>{d}</i></td><td class=red>{p}</td></tr>'
rows=''.join(row(*r) for r in [
('<path d="M31 6L56 50H6Z"/>','The Burning Fever','cooled in one night','3 pence'),
('<path d="M10 14Q22 4 31 14T52 14M10 31Q22 21 31 31T52 31M10 48Q22 38 31 48T52 48"/>','The Worm in the Tooth','it leaves, or the tooth does','2 pence'),
('<circle cx=31 cy=31 r=23 /><path d="M31 8V54"/>','The Sighing Sickness','found mostly in lovers','5 pence'),
('<path d="M31 6V56M12 18L50 44M50 18L12 44"/>','Holy Fire in the Feet','bring your bread with you','8 pence'),
('<circle cx=31 cy=24 r=16 /><path d="M31 40V58M20 50H42"/>','That Which Has No Name','ask quietly, after dark','gold')])
s=s[:b]+f'''<div class="p r"><h1 class=b style="font-size:44px">To the Sick of this City</h1><div class=rule></div>
<p>{cap}our barber has bled you, your priest has blessed you, and still you cough. Come to me. I ask what hurts, I look in a very old book, and I give you something in a bottle. Most of my patients never come back.</p>
<table>{rows}</table>
<p style="margin-top:10px"><span class=red>¶</span> <i>No money is returned to the dead, nor to their widows.</i></p>
<div class=m style="top:206px;width:122px;right:12px;color:#b3130c;transform:rotate(-4deg)">Mine did. She had two shadows.</div></div></div>'''
s=s.replace('</style>','table{border-collapse:collapse;width:108%;font-size:25px;line-height:1.08;border-top:3px double #24180f;border-bottom:3px double #24180f}td{padding:9px 6px 9px 0;vertical-align:middle}td:last-child{text-align:right;white-space:nowrap;font-size:26px}td svg{width:50px;height:50px;fill:none;stroke:#24180f;stroke-width:6;display:block}td b{font-weight:400}td i{font-size:22px}</style>',1)
open('doctor.html','w').write(s)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000}); q.goto("file:///tmp/t/book/doctor.html"); q.wait_for_timeout(1500); q.screenshot(path="/tmp/t/book/alchemist-our-doctor.png"); b.close()
