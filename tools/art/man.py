src=open('door.py').read(); exec(src[:src.index("open('door.html','w')")])
SK='#e8c08c'; r=random.Random(11)
C=lambda R,a,cx=300,cy=350:(cx+R*math.cos(math.radians(a)),cy+R*math.sin(math.radians(a)))
half='M299 190L322 184L324 202Q332 214 372 220C400 226 412 246 426 272L470 330C490 350 510 372 528 390C546 396 562 408 570 424L557 424L564 440L550 436L552 452L538 443C526 440 518 426 512 408C486 388 462 368 446 350C424 328 400 304 386 286C386 322 368 350 366 384C366 410 382 430 384 462C390 510 380 550 372 580C384 610 374 650 360 688C366 702 388 708 392 720H332C330 700 334 690 334 684C326 650 326 620 330 588C326 550 312 520 303 484L299 484'
both=lambda s:f'{s}<g transform="translate(600 0) scale(-1 1)">{s}</g>'
star=''.join(f'<path d="M{x:.0f} {y-k:.0f}v{2*k}M{x-k:.0f} {y:.0f}h{2*k}"/>' for x,y,k in [(330,240,4),(268,232,3),(360,262,3),(410,280,4),(192,276,4),(452,334,3),(150,330,3),(496,382,4),(108,378,4),(352,480,4),(250,490,3),(362,530,3),(236,540,4),(350,640,3),(252,650,4),(346,390,3),(256,392,3)])
keys=[k for k in SYM][:12]; ring=''
for i,k in enumerate(keys):
    x,y=C(267,i*30-75); a=i*30+15
    ring+=f'<g transform="translate({x:.1f} {y:.1f}) rotate({a}) scale(.66) translate(-31 -31)">{SYM[k]}</g>'
    x1,y1=C(246,i*30-90); x2,y2=C(288,i*30-90); ring+=f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"/>'
rays=''
for i in range(20):
    a=i*18-90; R=92 if i%2==0 else 78
    p=[C(56,a-6,300,130),C(R,a,300,130),C(56,a+6,300,130)]
    rays+='<path d="M%.1f %.1fL%.1f %.1fL%.1f %.1fZ"/>'%tuple(v for q in p for v in q)
def mark(x,y,l,on=0): return f'<g transform="translate({x} {y})"><circle r=17 fill="{RED if on else PAP}" stroke="{INK}" stroke-width=4 /><text y=8 text-anchor=middle font-family=B font-size=25 fill="{PAP if on else INK}" stroke=none>{l}</text></g>'
W=f'stroke="{PAP}" stroke-width="4" fill="none"'
man=f'''<svg viewBox="0 0 600 700" style="display:block;width:592px;margin:10px auto 0;overflow:visible" stroke-linejoin=round stroke-linecap=round>
<circle cx=300 cy=350 r=290 fill="{PAP}" stroke="{INK}" stroke-width=7 /><circle cx=300 cy=350 r=246 fill="#e6cf9c" stroke="{INK}" stroke-width=5 /><g fill=none stroke="{INK}" stroke-width=5>{ring}</g>
<g transform="translate(300 358) scale(.8) translate(-300 -402)">
<g fill="{GOLD}" stroke="{INK}" stroke-width=4>{rays}</g><circle cx=300 cy=130 r=58 fill="{GOLD}" stroke="{INK}" stroke-width=5 />
{both(f'<path d="{half}" fill="{NI}" stroke="{INK}" stroke-width=7 />')}
<g stroke="{GOLD}" stroke-width=3>{star}</g>
{both(f'<g {W}><path d="M314 250C340 238 362 256 360 296C358 318 340 326 320 316C312 300 314 270 314 250Z"/><path d="M322 270q14-6 28 2M322 288q16-4 30 4"/><circle cx=350 cy=586 r=15 /><path d="M343 480L346 568M357 480L354 568M345 604L346 676M354 604L352 676"/><path d="M340 476q10-14 20 0"/></g>')}
<path d="M300 226V318" {W}/>
<path d="M266 352Q300 344 334 352L330 362C346 392 332 420 300 420S254 392 270 362Z" {W}/><path d="M264 374q-14 0-10 14M336 374q14 0 10 14M284 338q-6-8 0-16M300 338q-6-8 0-14M316 338q-6-8 0-16" {W}/>
<path d="M322 300C296 284 290 262 304 256C314 252 320 260 322 268C326 258 338 252 346 260C356 274 340 290 322 300Z" fill="{RED}" stroke="{INK}" stroke-width=5 /><path d="M322 271a5 5 0 0 1 3 9l2 9h-10l2-9a5 5 0 0 1 3-9Z" fill="{INK}"/>
<path d="M224 440Q300 462 376 440L388 474Q350 486 338 496Q326 530 300 546Q274 530 262 496Q250 486 212 474Z" fill="{PAP}" stroke="{INK}" stroke-width=6 /><path d="M238 456Q260 470 270 492M362 456Q340 470 330 492M300 462V528M282 468L290 516M318 468L310 516" fill=none stroke="{INK}" stroke-width=3.5 />
<path d="M280 172V200Q300 212 320 200V172Z" fill="{SK}" stroke="{INK}" stroke-width=5 />
<path d="M300 76C268 76 256 102 259 132C261 162 280 184 300 186C320 184 339 162 341 132C344 102 332 76 300 76Z" fill="{SK}" stroke="{INK}" stroke-width=6 />
<path d="M300 72C262 70 246 98 250 134C250 146 254 156 260 160C258 140 262 118 276 104Q292 112 300 102Q308 112 324 104C338 118 342 140 340 160C346 156 350 146 350 134C354 98 338 70 300 72Z" fill="#6b3614" stroke="{INK}" stroke-width=5 /><path d="M268 92Q258 108 256 132M284 82Q272 90 268 104M332 92Q342 108 344 132M316 82Q328 90 332 104" fill=none stroke="{INK}" stroke-width=3 />
{both(f'<path d="M308 124Q318 117 330 124" fill=none stroke="{INK}" stroke-width=4.5 /><path d="M309 135Q319 126 330 135Q319 142 309 135Z" fill="#fff6dc" stroke="{INK}" stroke-width=3.5 /><circle cx=319 cy=134 r=3.6 fill="{INK}"/>')}
<path d="M300 132C299 146 294 150 294 154Q300 158 306 154M288 166Q300 171 312 166" fill=none stroke="{INK}" stroke-width=3.5 /></g>
<g>{mark(300,60,'A',1)}{mark(388,150,'B')}{mark(214,172,'C')}{mark(226,262,'D')}{mark(352,362,'E')}{mark(232,498,'F')}{mark(478,340,'G')}</g></svg>'''
p1=f'''<div class="p l" style="padding:44px 56px">{corners}<h1 class=b style="font-size:50px;margin:4px 0 0">The Marked Man</h1><h2 class=red style="margin:0">wherein every pain hath its place</h2>{man}
<div class=dl style="font-size:44px;transform:rotate(-2.5deg);margin-top:4px;text-align:center">why no letter upon the heart?</div></div>'''
def line(l,la,en,st,on=0):
    _n[0]+=1; q=random.Random(_n[0]); d='M4 6'+''.join(f'Q{x-36} {6+q.uniform(-1.6,1.6):.1f} {x} {6+q.uniform(-1.6,1.6):.1f}' for x in range(76,592,72))
    return f'<div class="ch {"on" if on else ""}"><svg viewBox="-20 -20 40 40" class=mk>{mark(0,0,l,on)}</svg><div class=t><span class=b2>{la}</span><i>{en}</i></div><em>{st}</em><svg class=ln viewBox="0 0 594 12" preserveAspectRatio=none><path d="{d}" fill=none stroke="{INK}" stroke-width=1.8 opacity=.55 /></svg></div>'
L=''.join([line('A','De Dolore Capitis','of pains in the head','I own this book',1),line('B','De Oculis','of the eyes','12 gold, at the bookseller'),line('C','De Dentibus','of the teeth','8 gold, at the bookseller'),line('D','De Pectore','of the breast and breath','not yet found'),line('E','De Ventre','of the belly, the inner cauldron','not yet found'),line('F','De Ossibus','of bones and joints','not yet found'),line('G','De Cute','of the skin','not yet found')])
p2=f'''<div class="p r" style="padding:44px 58px">{corners}<h1 class=b style="font-size:50px;margin:4px 0 0">Where Does It Hurt?</h1><h2 class=red style="margin:0 0 4px">touch the place, and its book will open</h2><div class=rule></div>{L}
<div class=two style="margin:22px 60px 0">{ribbon("Open Book A",BLUE,"#0f2563",0)}</div></div>'''
css+='''<style>@font-face{font-family:DL;src:url(node_modules/@fontsource/mrs-saint-delafield/files/mrs-saint-delafield-latin-400-normal.woff2)}.dl{font-family:DL;color:#b3130c;line-height:1.1;-webkit-text-stroke:.6px #b3130c}
.ch{position:relative;display:flex;align-items:center;gap:16px;height:84px}.ch .mk{width:50px;height:50px;flex:none;overflow:visible}.ch .t{flex:1}.b2{display:block;font:33px/1.05 B}.ch i{font-size:22px}.ch em{font-size:22px;text-align:right;width:150px;line-height:1.1;font-style:normal}.ch .ln{position:absolute;left:0;bottom:-4px;width:100%;height:12px}.on .b2{color:#b3130c;font-size:38px}.on em{color:#b3130c;font-weight:bold}</style>'''
open('man.html','w').write(f'{head}{css}<div id=b>{paper}{p1}{p2}</div>')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000}); q.goto("file:///tmp/t/book/man.html"); q.wait_for_timeout(1200); q.screenshot(path='alchemist-marked-man.png'); b.close()
