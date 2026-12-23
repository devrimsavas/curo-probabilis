src=open('ct.py').read()
exec(src[:src.index("bolt=lambda")])
SYM.update(thyme=f'<path d="M31 57V8M31 46L16 36M31 46L46 36M31 32L16 22M31 32L46 22"/><g {D}><circle cx=14 cy=34 r=5 /><circle cx=48 cy=34 r=5 /><circle cx=14 cy=20 r=5 /><circle cx=48 cy=20 r=5 /><circle cx=31 cy=8 r=5.5 /></g>',
 snow=f'<path d="M6 12H56L31 55Z"/><path d="M31 18V38M22 23L40 33M40 23L22 33" stroke-width=4 />',air='<path d="M31 6L56 50H6ZM13 36H49"/>',venus='<circle cx=31 cy=21 r=15 /><path d="M31 36V58M20 47H42"/>')
cx,cy,R=260,320,206; N=150; L=[];Rr=[];sc=''
for i in range(N+1):
    t=i/N; a=math.radians(-75+339*t); w=5+15*min(1,t*1.5); L.append((cx+(R+w)*math.cos(a),cy+(R+w)*math.sin(a))); Rr.append((cx+(R-w)*math.cos(a),cy+(R-w)*math.sin(a)))
    if i%4==2 and i<146:
        b=a+.03; sc+=f'<path d="M{cx+(R+w-1)*math.cos(a):.1f} {cy+(R+w-1)*math.sin(a):.1f}Q{cx+R*math.cos(b+.05):.1f} {cy+R*math.sin(b+.05):.1f} {cx+(R-w*.45)*math.cos(a):.1f} {cy+(R-w*.45)*math.sin(a):.1f}"/>'
body='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in L+Rr[::-1])+'Z'
belly='M'+'L'.join(f'{cx+(R-(5+15*min(1,i/N*1.5))*.45)*math.cos(math.radians(-75+339*i/N)):.1f} {cy+(R-(5+15*min(1,i/N*1.5))*.45)*math.sin(math.radians(-75+339*i/N)):.1f}' for i in range(N+1))
def flask(x,y,c,k): return f'<g transform="translate({x} {y})"><path d="M-9-46H9M-7-44V-18C-36-8-36 34 0 34S36-8 7-18V-44" fill="{PAP}" stroke="{INK}" stroke-width=5 /><path d="M-27 6Q-12-1 0 6T27 6C26 24 14 31 0 31S-26 24-27 6Z" fill="{c}"/><g transform="translate(-17 44) scale(.55)" fill=none stroke="{INK}" stroke-width=7>{SYM[k]}</g></g>'
rays=''.join(f'<path d="M145 320L{145+25*math.cos(q*math.pi/8):.1f} {320+25*math.sin(q*math.pi/8):.1f}"/>' for q in range(16))
emb=f'''<svg viewBox="0 0 520 640" style="display:block;width:560px;margin:2px auto 0;overflow:visible" stroke-linejoin=round stroke-linecap=round>
<circle cx=260 cy=320 r=184 fill="{PAP}" stroke="{INK}" stroke-width=4 />
<path d="M260 174L406 320L260 466L114 320ZM154 214H366V426H154Z" fill=none stroke="{RED}" stroke-width=4 /><circle cx=260 cy=320 r=148 fill=none stroke="{INK}" stroke-width=2.5 />
<path id=mt d="M260 320m-160 0a160 160 0 1 1 320 0a160 160 0 1 1-320 0" fill=none /><text font-family=S font-size=25 fill="{INK}"><textPath href=#mt textLength=990>CONTRARIA · CONTRARIIS · CURANTUR · OMNIS · HUMOR · </textPath></text>
<path d="{body}" fill="{BLUE}" stroke="{INK}" stroke-width=5 /><g fill=none stroke="{GOLD}" stroke-width=3.2>{sc}</g><path d="{belly}" fill=none stroke="{INK}" stroke-width=3 />
<g transform="translate(238 114) rotate(4)"><path d="M-38-24C-20-40 14-42 34-28C52-22 74-16 82-6C62-4 50 0 40 4C54 8 66 8 76 6C66 24 36 34 6 28C-14 26-28 22-40 18Z" fill="{BLUE}" stroke="{INK}" stroke-width=5 /><path d="M34-28C40-20 30-16 22-20" fill=none stroke="{INK}" stroke-width=3 /><circle cx=22 cy=-12 r=7 fill="{GOLD}" stroke="{INK}" stroke-width=3.5 /><circle cx=22 cy=-12 r=2.4 fill="{INK}"/><path d="M40 4l6 8 5-7 6 7 4-6" fill="{PAP}" stroke="{INK}" stroke-width=2.5 /><path d="M-22-34l-8-20 14 10 4-20 12 16 10-18 6 20" fill="{GOLD}" stroke="{INK}" stroke-width=4 /></g>
<g stroke="{INK}" stroke-width=4>{rays}</g><circle cx=145 cy=320 r=15 fill="{GOLD}" stroke="{INK}" stroke-width=4 /><path d="M140 317v2M150 317v2M140 325q5 4 10 0" stroke="{INK}" stroke-width=3 fill=none />
<path d="M382 300A20 20 0 1 0 382 340A25 25 0 0 1 382 300Z" fill="{GOLD}" stroke="{INK}" stroke-width=4 />
<path d="M214 432C226 420 236 410 236 392C216 394 200 388 199 372C192 370 192 362 197 358C190 354 190 347 194 341C184 341 172 337 177 328C186 312 194 302 195 288C196 250 226 220 272 222C332 226 356 280 342 336C334 366 312 384 312 408C312 420 322 428 334 432Q274 448 214 432Z" fill="#e6cf9c" stroke="{INK}" stroke-width=6 />
<path d="M197 358h16M198 312Q210 302 222 312Q210 320 198 312M196 298Q210 290 226 300M284 326C300 312 312 332 298 342C290 348 286 356 280 350M246 388Q276 382 292 360M300 378l8 26M286 388l6 30M270 394l2 32" fill=none stroke="{INK}" stroke-width=4 /><circle cx=208 cy=311 r=3.6 fill="{INK}"/>
<path d="M230 276L212 304M230 266H312M272 282L240 352M314 288L298 320" stroke="{RED}" stroke-width=4 fill=none />
{''.join(f'<circle cx={x} cy={y} r=20 fill="{c}" stroke="{INK}" stroke-width=4.5 /><text x={x} y={y+9} text-anchor=middle font-family=S font-size=27 fill="{f}">{t}</text>' for x,y,c,f,t in((230,266,RED,PAP,'F'),(272,258,GOLD,INK,'R'),(314,270,BLUE,PAP,'M')))}
{flask(34,76,GOLD,'fire')}{flask(486,76,'#cfe3e6','water')}{flask(34,524,RED,'venus')}{flask(486,524,'#5a2418','air')}</svg>'''
cap=lambda L:re.search(r'<svg class=dc.*?</svg>',s,re.S).group(0).replace('>Y</text>',f'>{L}</text>')
T='<h1 class=b style="font-size:{}px;margin-top:{}px">{}</h1><h2 class=red style="margin:0 0 {}px">{}</h2>'
p1=f'<div class="p l" style="padding:48px 60px">{corners}{T.format(62,6,"De Dolore Capitis",0,"of the Pains of the Head, and whence they rise")}{emb}</div>'
p2=f'''<div class="p r" style="padding:52px 64px">{corners}{T.format(46,22,"Liber Primus",6,"wherein the learned reader is instructed")}<div class=rule></div>
<p>{cap('T')}he vulgar man saith only, <i>caput dolet,</i> and holdeth it. But the head is a chamber above a kitchen, and whatsoever is cooked below riseth into it as smoke.</p>
<p>Three cells hath the head: <b class=red>F</b> for fancies, <b class=red>R</b> for reason, <b class=red>M</b> for memory. Where the smoke lodgeth, there it acheth.</p>
<p>Ask therefore not <i>how</i> it acheth, for they will tell thee marvels. Ask what he eateth, how he sleepeth, and <i>whom he looketh upon.</i></p>
<p><span class=red>¶</span> He that is hot shall be cooled. He that is wet shall be dried. He that is foolish shall be charged double.</p></div>'''
row=lambda k,n,t:f'<div class=q>{sg(SYM[k],70)}<p><b class=red>{n}</b> {t}</p></div>'
p3=f'''<div class="p l" style="padding:52px 60px">{corners}{T.format(46,22,"Causae",6,"four are the fountains of this evil")}<div class=rule></div>
{row('fire','Ex Bile Flava.','The yellow bile boileth over. Os amarum, a bitter mouth; he is hot of brow and quick to quarrel, <i>etiam cum cane.</i>')}
{row('water','Ex Phlegmate.','A cold slime sitteth in the skull. The head is heavy at dawn, and worse when the river is high.')}
{row('air','Ex Vapore Vini.','Fumes climb from the belly. He drinketh the well dry, and remembereth little, and that little he denieth.')}
{row('venus','Ex Phantasmate Amantium.','A face hath entered by the eye and will not leave. He sigheth, he eateth not; <i>pulsus saltat</i> when a certain name is spoken.')}</div>'''
def rem(k,a,x,b,y,q): return f'<tr><td>{sg(SYM[k],58)}</td><td class=e>{sg(SYM[a],72)}<b>{x}</b></td><td class=pl>+</td><td class=e>{sg(SYM[b],72)}<b>{y}</b></td><td><i>{q}</i></td></tr>'
p4=f'''<div class="p r" style="padding:52px 58px">{corners}{T.format(46,22,"Remedia",6,"let each evil be driven out by its contrary")}<div class=rule></div>
<table class=rem>{rem('fire','willow','ii','vinegar','i','cold, before noon')}{rem('water','garlic','iii','pepper','i','hot, by the fire')}{rem('air','honey','i','snow','iv','slowly, in the dark')}{rem('venus','honey','ii','thyme','iii','warm, and alone')}</table>
<p style="margin-top:16px"><span class=red>¶</span> Give not the remedy of one to another. The head is one, but the kitchens are four.</p>
<div class=hand style="font-size:28px;margin:24px 0 0 6px">I gave the vinegar to a lover once.<br>He wrote verses for a month. All of them bad.</div></div>'''
src=open('ct.py').read()
css=re.search(r"css='''(.*?)'''",src,re.S).group(1)+'''<style>.p p{font-size:28px;line-height:1.24;margin-bottom:13px}.q{margin:18px 0;align-items:flex-start}.q .s{width:66px!important;height:66px!important;margin-top:8px}.q p{font-size:27px}.rem{width:100%;border:0;font-size:25px}.rem td{padding:15px 4px;border-bottom:2px solid #24180f55;text-align:left!important;white-space:normal!important}.rem .s{display:inline-block;vertical-align:middle;width:auto}.e b{font:34px S;color:#b3130c;margin-left:8px;vertical-align:middle}.e{white-space:nowrap!important}.pl{font-size:44px!important}.rem td:first-child{border-right:3px double #24180f;padding-right:12px;width:80px}.rem td:nth-child(2){padding-left:18px}.rem i{font-size:24px}@font-face{font-family:Q;src:url(node_modules/@fontsource/mrs-saint-delafield/files/mrs-saint-delafield-latin-400-normal.woff2)}.hand{font:45px/1.2 Q!important;color:#a3120c;-webkit-text-stroke:.7px #a3120c;white-space:nowrap}</style>'''
page=lambda a,b:f'{head}{css}<div id=b>{paper}{a}{b}</div>'
open('ct1.html','w').write(page(p1,p2)); open('ct2.html','w').write(page(p3,p4))
from playwright.sync_api import sync_playwright
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000})
    for n in(1,2):
        q.goto(f"file:///tmp/t/book/ct{n}.html"); q.wait_for_timeout(1200); im.append(cv2.imdecode(np.frombuffer(q.screenshot(),np.uint8),1))
    b.close()
cv2.imwrite('de-dolore-capitis.png',np.vstack(im))
