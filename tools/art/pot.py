src=open('door.py').read(); exec(src[:src.index("open('door.html','w')")])
SNOW=[k for k in SYM if k not in('willow','vinegar','salt','honey','garlic','pepper','fire','water','moon','sun','thyme')]; print(SNOW)
st=lambda w=5:f'stroke="{INK}" stroke-width="{w}"'
IRON='#333a4a'; HI=f'fill="none" stroke="{PAP}" stroke-width="4"'
o_=arch(60,40,480,600,.4); i_=arch(82,72,436,568,.4)
r=random.Random(4)
bricks=''
for n,y in enumerate(range(90,640,44)):
    bricks+=f'<path d="M70 {y}H530"/>'+''.join(f'<path d="M{x} {y}V{y+44}"/>' for x in range(90+(n%2)*42,530,84))
def flame(x,y,s,c): return f'<path transform="translate({x} {y}) scale({s})" d="M0 0C-34-4-40-40-22-62C-22-48-14-44-10-48C-20-80 2-96 6-122C22-100 14-84 26-70C32-76 32-84 30-92C50-64 44-6 0 0Z" fill="{c}" {st(5/s)}/>'
fire=''.join(flame(x,612,s,RED) for x,s in((170,.8),(228,1.05),(300,1.15),(372,1.05),(430,.8)))+''.join(flame(x,610,s,GOLD) for x,s in((200,.5),(262,.62),(332,.66),(402,.5)))
logs=f'<g {st()} fill="{BR}"><path d="M130 600L440 622L436 644L128 622Z"/><path d="M160 644L470 600L474 622L166 662Z"/><ellipse cx="470" cy="611" rx="8" ry="12" fill="{PAP}"/><ellipse cx="129" cy="611" rx="8" ry="12" fill="{PAP}"/></g>'
def swirl(d,w): return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w+9}"/><path d="{d}" fill="none" stroke="{PAP}" stroke-width="{w}"/>'
steam=swirl('M236 318C196 284 262 262 230 226C214 206 224 186 244 190C256 194 252 208 242 206',9)+swirl('M300 312C340 272 270 246 304 206C326 178 300 156 284 170C276 180 286 190 294 184',10)+swirl('M366 318C404 288 346 268 372 236',9)
raven=f'''<g transform="translate(424 152)" {st(5)}><path d="M-14 0V-14M6 0V-14" fill="none"/><path d="M-58-66L-88-58L-60-52C-54-24-30-8 4-10C22-12 34-20 44-30L84-14L74-34L50-52C38-72 14-82-12-80C-22-94-52-94-58-66Z" fill="{INK}"/><path d="M-20-58C0-64 26-56 42-38M-18-46C-2-50 18-44 30-32M-12-34Q4-36 16-26" {HI}/><circle cx="-40" cy="-70" r="6" fill="{GOLD}" stroke="none"/><path d="M-88-58L-60-60" stroke="{PAP}" stroke-width="2.5"/></g>'''
pot=f'''<svg viewBox="0 0 600 680" style="display:block;width:560px;margin:4px auto 0;overflow:visible" stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="h"><path d="{i_}"/></clipPath></defs>
<path d="{o_}" fill="{RED}" {st(6)}/><path d="{i_}" fill="{BR}" {st(6)}/>
<g clip-path="url(#h)"><g {st(3.5)} opacity=".8">{bricks}</g><ellipse cx="300" cy="570" rx="250" ry="170" fill="#ff9a00" opacity=".45"/><ellipse cx="300" cy="590" rx="180" ry="120" fill="#ffd34d" opacity=".55"/><path d="M60 640H540V690H60Z" fill="{INK}"/></g>
<path d="M96 152H504V166H96Z" fill="{IRON}" {st()}/>{raven}
{fire}{logs}
<g fill="none" stroke="{INK}" stroke-width="13"><path d="M152 336C150 230 220 166 300 166S450 230 448 336"/></g><path d="M152 336C150 230 220 166 300 166S450 230 448 336" fill="none" stroke="#7f8aa3" stroke-width="5"/>
<path d="M136 356C104 430 130 520 206 548H394C470 520 496 430 464 356Z" fill="{IRON}" {st(7)}/><path d="M196 540L180 590M404 540L420 590" stroke="{INK}" stroke-width="18"/>
<path d="M150 400C142 446 162 498 206 522M172 408C168 440 180 474 202 494" {HI}/>
<ellipse cx="300" cy="340" rx="180" ry="38" fill="{IRON}" {st(7)}/><ellipse cx="300" cy="338" rx="154" ry="25" fill="{GOLD}" {st(5)}/>
<g fill="{PAP}" {st(4)}><circle cx="230" cy="336" r="12"/><circle cx="256" cy="346" r="7"/><circle cx="352" cy="332" r="14"/><circle cx="384" cy="342" r="8"/><circle cx="306" cy="344" r="9"/></g>
{steam}
<g transform="translate(300 446) scale(1.35) translate(-31 -31)" fill="none" stroke="{PAP}" stroke-width="4.5"><circle cx="31" cy="31" r="21"/><path d="M31 10L50 42H12Z"/><circle cx="31" cy="31" r="4" fill="{PAP}"/></g></svg>'''
p1=f'''<div class="p l" style="padding:44px 56px">{corners}<h1 class=b style="font-size:50px;margin:4px 0 0">The Cauldron</h1><h2 class=red style="margin:0">for Tomas, son of the cooper</h2>{pot}
<div style="text-align:center;font-size:25px;font-style:italic;margin-top:0">It hisses softly, and smells of a cold morning.</div></div>'''
# ---- the shelf: every thing has its own shape, sign and name
def cork(x,y,w): return f'<path d="M{x-w} {y}L{x-w+2} {y-14}H{x+w-2}L{x+w} {y}Z" fill="{BR}" {st(4)}/>'
def tag(k,y): return f'<g transform="translate(0 {y})"><path d="M-23-21Q0-26 23-21Q27 0 22 22Q0 26-23 21Q-27 0-23-21Z" fill="{PAP}" {st(3.5)}/><g transform="scale(.56) translate(-31 -31)" fill="none" {st(6.5)}>{SYM[k]}</g></g>'
sn=SNOW[0]
T={
'honey':f'<path d="M-32-92H32V-80C52-66 54-14 38 0H-38C-54-14-52-66-32-80Z" fill="{GOLD}" {st()}/><path d="M-38-94Q0-122 38-94L42-82Q0-92-42-82Z" fill="{PAP}" {st(4)}/><path d="M-40-84Q0-94 40-84" stroke="{RED}" stroke-width="5" fill="none"/>'+tag('honey',-38),
sn:f'<path d="M-11-104V-72C-54-58-56 0 0 0S54-58 11-72V-104Z" fill="{PAP}" {st()}/><path d="M-41-40Q-20-50 0-42T41-40C42-14 26-2 0-2S-42-14-41-40Z" fill="#2f74d8" {st(3)}/>'+cork(0,-102,12)+tag(sn,-30),
'willow':f'<g fill="{BR}" {st()}><path d="M-40 0L-30-104L-16-106L-20 0Z"/><path d="M-20 0L-10-112L6-110L2 0Z"/><path d="M2 0L12-108L26-104L24 0Z"/><path d="M24 0L32-98L46-92L42 0Z"/></g><path d="M-44-66Q0-54 48-62M-46-20Q0-10 46-18" stroke="{GOLD}" stroke-width="7" fill="none"/>'+tag('willow',-40),
'vinegar':f'<path d="M-9-112H13L9-78C38-68 42-18 32 0H-32C-42-18-38-68-9-78Z" fill="{RED}" {st()}/><path d="M10-98C44-100 48-60 34-48" fill="none" {st(6)}/>'+cork(2,-110,11)+tag('vinegar',-34),
'garlic':f'<path d="M0-112C-4-92-4-84-10-76C-54-62-54-4 0 0C54-4 54-62 10-76C6-86 6-98 8-110Z" fill="{PAP}" {st()}/><path d="M-6-74C-34-50-32-16-14-3M6-74C34-50 32-16 14-3" fill="none" {st(3.5)}/>'+tag('garlic',-34),
'pepper':f'<path d="M-24-80C-50-50-52-8-38 0H38C52-8 50-50 24-80Z" fill="#8a5a22" {st()}/><path d="M-24-80C-38-100-20-104-12-96Q0-108 12-96C22-104 38-98 24-80Z" fill="#8a5a22" {st()}/><path d="M-26-80H26" stroke="{RED}" stroke-width="7"/><g fill="{INK}"><circle cx="-50" cy="-5" r="5"/><circle cx="50" cy="-5" r="5"/><circle cx="58" cy="-5" r="4"/></g>'+tag('pepper',-36),
'thyme':f'<g fill="none" {st(5)}><path d="M0-4L-34-104M0-4L-14-112M0-4L12-112M0-4L34-102"/></g><g fill="#1f7a3a" {st(3)}>'+''.join(f'<ellipse cx="{x0*t+dx:.0f}" cy="{-4+(y0+4)*t:.0f}" rx="9" ry="6"/>' for x0,y0 in((-34,-104),(-14,-112),(12,-112),(34,-102)) for t in(.62,.8,.98) for dx in(-7,7))+f'</g><path d="M-16-6L-10-30H10L16-6Z" fill="{RED}" {st(4)}/>'+f'<g transform="translate(0 6)">{tag("thyme",-28)}</g>',
'salt':f'<path d="M-42-54H42C40-18 26-8 16 0H-16C-26-8-40-18-42-54Z" fill="{BLUE}" {st()}/><path d="M-38-56Q-20-98 0-100Q22-96 38-56Z" fill="#fff8e6" {st()}/><path d="M-12-78l3 3M8-84l3 3M4-68l3 3M-22-64l3 3M20-66l3 3" {st(4)}/>'+tag('salt',-26),
}
N={'honey':('honey',5),sn:('snow water',2),'willow':('willow bark',6),'vinegar':('vinegar',4),'garlic':('garlic',7),'pepper':('pepper',1),'thyme':('thyme',3),'salt':('salt',9)}
def tally(n):
    s='';x=0
    for q in range(n):
        if q%5==4: s+=f'<path d="M{x-30} 12L{x-2} 2"/>'; x+=6
        else: s+=f'<path d="M{x} 0L{x-1} 14"/>'; x+=7
    return f'<g transform="translate({-x/2+3:.0f} 32)" fill="none" stroke="{NI}" stroke-width="3">{s}</g>'
def shelf(y,ks):
    g=f'<path d="M-6 {y}Q150 {y-3} 300 {y+1}T600 {y}L596 {y+17}Q300 {y+20} -2 {y+17}Z" fill="{BR}" {st()}/><path d="M20 {y+9}Q120 {y+6} 210 {y+9}M330 {y+9}Q420 {y+12} 560 {y+8}" fill="none" {st(2.5)}/>'
    for i,k in enumerate(ks):
        x=76+i*148; g+=f'<g transform="translate({x} {y-3})">{T[k]}</g><g transform="translate({x} {y+44})"><text text-anchor="middle" font-size="25" fill="{INK}" y="2">{N[k][0]}</text><g transform="translate(0 -18)">{tally(N[k][1])}</g></g>'
    return g
sh=f'<svg viewBox="0 0 594 440" style="display:block;width:100%;overflow:visible;margin-top:6px" stroke-linejoin="round" stroke-linecap="round">{shelf(130,["honey",sn,"willow","vinegar"])}{shelf(346,["garlic","pepper","thyme","salt"])}</svg>'
p2=f'''<div class="p r" style="padding:44px 58px">{corners}<h1 class=b style="font-size:50px;margin:4px 0 0">My Shelf</h1><h2 class=red style="margin:0">one touch, one measure</h2><div class=rule></div>{sh}
<div class=rule></div><div class=my style="margin-top:6px">In the pot: honey, one measure.<br>Snow water, three. One more?</div>
<div class=two>{ribbon("Bottle It",BLUE,"#0f2563",0)}{ribbon("Pour It Out",RED,"#6e0b07",1)}</div></div>'''
open('pot.html','w').write(f'{head}{css}<div id=b>{paper}{p1}{p2}</div>')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000}); q.goto("file:///tmp/t/book/pot.html"); q.wait_for_timeout(1200); q.screenshot(path='alchemist-cauldron.png'); b.close()
