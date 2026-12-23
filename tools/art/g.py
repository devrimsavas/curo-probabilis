import cv2,numpy as np,math,random
f=cv2.imread('face.png',-1); a=f[...,3]
a[170:350,0:112]=0; a[170:350,508:]=0
a=cv2.GaussianBlur(a,(0,0),2.4); a=np.clip((a.astype(float)-105)*9,0,255).astype(np.uint8)  # bolder, like cut in wood
SIL='M320 40C262 60 215 150 196 235C172 300 130 330 122 380C116 430 96 450 84 490L70 680H610L595 490C560 460 524 440 518 380C508 330 470 300 444 235C425 150 378 60 320 40Z'
m=np.zeros(a.shape,np.uint8)
def bez(p0,p1,p2,p3): return [tuple(((1-t)**3*np.array(p0)+3*(1-t)**2*t*np.array(p1)+3*(1-t)*t*t*np.array(p2)+t**3*np.array(p3)).astype(int)) for t in np.linspace(0,1,20)]
pts=bez((320,40),(262,60),(215,150),(196,235))+bez((196,235),(172,300),(130,330),(122,380))+bez((122,380),(116,430),(96,450),(84,490))+[(70,680),(610,680),(595,490)]+bez((595,490),(560,460),(524,440),(518,380))+bez((518,380),(508,330),(470,300),(444,235))+bez((444,235),(425,150),(378,60),(320,40))
cv2.fillPoly(m,[np.array(pts,np.int32)],255); a=cv2.min(a,m)
f[...,3]=a; cv2.imwrite('wood.png',f)
INK,RED,BLUE,GOLD='#1d120a','#b3130c','#1b3f9a','#e0a100'
random.seed(5)
def leaf(x,y,ang,s,c):
    return f'<g transform="translate({x:.0f} {y:.0f}) rotate({ang:.0f}) scale({s})"><path d="M0 0C4-10 14-8 13-17C20-13 22-20 31-19C26-12 33-8 30-2C34 4 26 7 29 15C20 15 18 9 12 13C13 6 4 8 0 0Z" fill="{c}" stroke="{INK}" stroke-width="2.4"/><path d="M2 0L24-3M12-2L17-11M13-2L18 7" stroke="{INK}" stroke-width="1.6" fill="none"/></g>'
def vine(x,y0,y1,amp):
    p=[];out='';n=60
    for i in range(n+1):
        y=y0+(y1-y0)*i/n; p.append((x+amp*math.sin(i/n*math.pi*7),y))
    d='M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in p)
    out+=f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="5"/>'
    for k,i in enumerate(range(3,n-1,4)):
        X,Y=p[i]; side=1 if k%2 else -1
        if k%5==4: out+=''.join(f'<circle cx="{X+side*(12+dx)}" cy="{Y+dy}" r="6" fill="{RED}" stroke="{INK}" stroke-width="2.4"/>' for dx,dy in((0,0),(10,5),(3,11)))
        else: out+=leaf(X,Y,(0 if side>0 else 180)+random.randint(-28,28),.95,[BLUE,GOLD,RED,GOLD][k%4])
    return out
def arch(x,y,w,h,r):  # pointed arch path, springing at y+h*r
    s=y+h*r; return f'M{x} {y+h}V{s}C{x} {y+h*r*.45} {x+w*.32} {y+h*.09} {x+w/2} {y}C{x+w*.68} {y+h*.09} {x+w} {y+h*r*.45} {x+w} {s}V{y+h}Z'
def pinn(x,top,base):
    g=f'<path d="M{x-17} {base}V{top+70}L{x} {top}L{x+17} {top+70}V{base}Z" fill="#e6cf9c" stroke="{INK}" stroke-width="5"/><path d="M{x} {top+18}V{base}M{x-17} {top+72}H{x+17}" stroke="{INK}" stroke-width="3"/>'
    for i in range(3): g+=f'<path d="M{x-5-i*4} {top+22+i*16}q-10-2-9-11M{x+5+i*4} {top+22+i*16}q10-2 9-11" stroke="{INK}" stroke-width="4" fill="none"/>'
    g+=f'<path d="M{x} {top-20}V{top+4}M{x-8} {top-10}H{x+8}" stroke="{INK}" stroke-width="5"/>'
    for yy in range(int(top+88),int(base)-24,52): g+=f'<path d="{arch(x-9,yy,18,38,.4)}" fill="{INK}"/>'
    return g
W,H=500,560
niche=f'''<svg viewBox="0 0 {W} {H}" style="display:block;width:490px;margin:22px auto 26px;overflow:visible"><defs><clipPath id=k><path d="{arch(98,78,304,410,.42)}"/></clipPath>
<pattern id=h width=9 height=7 patternUnits=userSpaceOnUse><path d="M0 1.5H9" stroke="{INK}" stroke-width=2 /></pattern></defs>
{pinn(46,40,512)}{pinn(454,40,512)}
<path d="M66 300C66 150 170 90 250 8C330 90 434 150 434 300" fill="#e6cf9c" stroke="{INK}" stroke-width=6 />
{''.join(f'<path d="M{250-s*t[0]} {t[1]}q{-s*4}-16 {-s*20}-13q{s*2} 12 {s*13} 19" fill="{INK}"/>' for s in(1,-1) for t in((38,50),(86,96),(130,140),(163,190)))}
<path d="M250-26V10M237-11H263" stroke="{INK}" stroke-width=7 />
<path d="{arch(82,54,336,436,.42)}" fill="{RED}" stroke="{INK}" stroke-width=5 /><path d="{arch(98,78,304,410,.42)}" fill="#e6cf9c" stroke="{INK}" stroke-width=5 />
<g clip-path=url(#k)><path d="M98 60H402V500H98Z" fill=url(#h) />
{''.join(f'<path d="M250 268L{250+400*math.cos(q*math.pi/12+.06)} {268+400*math.sin(q*math.pi/12+.06)}L{250+400*math.cos(q*math.pi/12+.19)} {268+400*math.sin(q*math.pi/12+.19)}Z" fill="#e6cf9c"/>' for q in range(24))}
<circle cx=250 cy=268 r=132 fill="{GOLD}" stroke="{INK}" stroke-width=5 /><circle cx=250 cy=268 r=119 fill=none stroke="{INK}" stroke-width=2.5 stroke-dasharray="3 8"/>
<g transform="translate(26 138) scale(.7)"><path d="{SIL}" fill="{BLUE}" stroke="{INK}" stroke-width=9 /><path d="M322 150C250 160 226 240 226 330C226 420 250 560 322 610C400 560 424 420 424 330C424 240 396 160 322 150Z" fill="#ecd9ab"/><image href=wood.png width=640 height=680 /></g></g>
<path d="M98 250q22 12 14 34q30-8 44 12M402 250q-22 12-14 34q-30-8-44 12" fill=none stroke="{INK}" stroke-width=0 />
<path d="M10 520L-34 530L-20 552L-38 576H40V540H460V576H538L520 552L534 530L490 520Z" fill="{INK}"/><path d="M-4 494H504V552H-4Z" fill="#e6cf9c" stroke="{INK}" stroke-width=5 />
<text x=250 y=533 text-anchor=middle font-family=S font-size=24 letter-spacing=1.2 fill="{INK}">FIRE IS NOT DRIVEN OUT BY FIRE</text></svg>'''
cap=f'''<svg class=dc viewBox="0 0 120 120"><rect x=3 y=3 width=114 height=114 fill="{BLUE}" stroke="{INK}" stroke-width=5 /><rect x=11 y=11 width=98 height=98 fill=none stroke="{GOLD}" stroke-width=3 />
<path d="M18 102C40 96 20 70 34 60S22 30 40 20M102 102C80 96 100 70 86 60S98 30 80 20" fill=none stroke="{GOLD}" stroke-width=3.5 />{''.join(f'<circle cx={x} cy={y} r=5 fill="{RED}" stroke="{GOLD}" stroke-width=2 />' for x,y in((22,24),(98,24),(22,98),(98,98)))}
<text x=60 y=93 font-family=B font-size=98 text-anchor=middle fill="{GOLD}" stroke="{INK}" stroke-width=7 paint-order=stroke>W</text></svg>'''
s=open('page.html').read()
s=s.replace('<style>','<style>@font-face{font-family:B;src:url(node_modules/@fontsource/unifrakturmaguntia/files/unifrakturmaguntia-latin-400-normal.woff2)}',1)
i=s.index('<div class="p l">'); j=s.index('<div class="p r">')
s=s[:i]+f'''<div class="p l"><svg style="position:absolute;left:4px;top:20px;width:104px;height:890px" viewBox="-12 0 104 890">{vine(40,14,876,12)}</svg>
<h1 class=b>Master Orsolus</h1><h2><span class=red>called the Cold</span>, who never lit a fire</h2>{niche}
<p style="text-align:center;font-style:italic;margin:14px 0 8px">He healed three cities of the fever, and was<br>found frozen at his table in the month of June.</p></div>'''+s[j:]
s=s.replace('<h1 style="font-size:30px;letter-spacing:3px">OF THE BURNING FEVER</h1>','<h1 class=b style="font-size:46px">Of the Burning Fever</h1>')
a=s.index('<svg class=dc'); b=s.index('</svg>',a)+6; s=s[:a]+cap+s[b:]
s=s.replace('<p>The fourth','<p><span class="red">¶</span> The fourth').replace('<i>Orsolus was','<span class="red">¶</span> <i>Orsolus was').replace('<i>And being','<span class="red">¶</span> <i>And being')
s=s.replace('</style>','''.b{font:62px/1 B;letter-spacing:0;margin-bottom:4px}.red{color:#b3130c}.l{padding:40px 30px 20px 96px}.r{padding-top:44px}.dc{width:122px;height:122px;margin:6px 16px 4px 0}
.f svg{stroke-width:6}.m:first-of-type{color:#b3130c}</style>''',1)
s=s.replace('margin-top:165px','margin-top:150px').replace('translate(20 -42)','translate(30 -38)')
open('gothic.html','w').write(s)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={"width":1500,"height":1000}); g.goto("file:///tmp/t/book/gothic.html"); g.wait_for_timeout(1500); g.screenshot(path="/tmp/t/book/alchemist-gothic-page.png"); b.close()
