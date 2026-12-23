import re,math,random
import cv2,numpy as np
src=open('g.py').read(); exec("INK"+src.split("\nINK",1)[1].split("W,H=500,560")[0])
PAP='#f0ddb0'; s=open('doctor.html').read(); head=s[:s.index('<div id=b>')]; paper=re.search(r'<div id=b>(<svg.*?</svg>)',s,re.S).group(1)
def sg(p,w=62,f='none'): return f'<svg class=s viewBox="0 0 62 62" style="width:{w}px;height:{w}px" >{p}</svg>'
D=f'fill="{INK}" stroke="none"'
SYM={'willow':'<path d="M31 6V56M31 20L12 8M31 20L50 8M31 36L14 26M31 36L48 26"/>','vinegar':f'<path d="M31 8V54M8 31H54"/><g {D}><circle cx=16 cy=16 r=4.5 /><circle cx=46 cy=16 r=4.5 /><circle cx=16 cy=46 r=4.5 /><circle cx=46 cy=46 r=4.5 /></g>',
'salt':'<circle cx=31 cy=31 r=23 /><path d="M8 31H54"/>','honey':f'<path d="M31 6L53 18V44L31 56L9 44V18Z"/><circle cx=31 cy=31 r=5 {D}/>','garlic':'<path d="M31 6V20M31 20C6 28 10 56 31 56S56 28 31 20M31 20V56"/>','pepper':f'<path d="M31 6L56 50H6Z"/><circle cx=31 cy=36 r=5 {D}/>',
'fire':'<path d="M31 6L56 50H6Z"/>','water':'<path d="M6 12H56L31 55Z"/>','moon':f'<path d="M40 6A26 26 0 1 0 40 56A32 32 0 0 1 40 6Z" {D}/>','sun':f'<circle cx=31 cy=31 r=21 /><circle cx=31 cy=31 r=5 {D}/>'}
knot=lambda t:f'<g transform="{t}"><path d="M6 6H92C92 40 40 92 6 92Z" fill="{INK}"/><path d="M14 14H78C74 40 40 74 14 78Z" fill=none stroke="#e6cf9c" stroke-width=4 /><path d="M16 16C60 22 60 40 34 44S16 60 48 54M16 60C22 16 40 16 44 40S62 58 58 20" fill=none stroke="#e6cf9c" stroke-width=5 /></g>'
corners='<svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 710 930">'+knot('translate(14 14) scale(.9)')+knot('translate(696 14) scale(-.9 .9)')+knot('translate(14 916) scale(.9 -.9)')+knot('translate(696 916) scale(-.9 -.9)')+f'<path d="M104 24H606M104 906H606M24 104V826M686 104V826" stroke="{INK}" stroke-width=4 /></svg>'
bolt=lambda x,y,r,c=GOLD:f'<path transform="translate({x} {y}) rotate({r})" d="M0 0L26 34L12 38L40 84L-6 46L10 42Z" fill="{c}" stroke="{INK}" stroke-width=5 />'
fig=f'''<svg viewBox="0 0 520 600" style="display:block;width:570px;margin:-34px auto 0" stroke-linejoin=round stroke-linecap=round>
<circle cx=260 cy=320 r=236 fill="{RED}" stroke="{INK}" stroke-width=7 /><circle cx=260 cy=320 r=212 fill="{PAP}" stroke="{INK}" stroke-width=5 />
{''.join(f'<path d="M260 320L{260+209*math.cos(q*math.pi/16)} {320+209*math.sin(q*math.pi/16)}L{260+209*math.cos(q*math.pi/16+.1)} {320+209*math.sin(q*math.pi/16+.1)}Z" fill="{GOLD}"/>' for q in range(32))}
{bolt(96,150,18)}<g transform="translate(520 0) scale(-1 1)">{bolt(60,300,-6)}</g>{bolt(60,300,-6)}
<path d="M130 548C150 500 190 486 214 478V440H306V478C330 486 370 500 390 548Q260 580 130 548Z" fill="{BLUE}" stroke="{INK}" stroke-width=6 /><path d="M214 478Q260 520 306 478" fill="{PAP}" stroke="{INK}" stroke-width=5 />
<path d="M150 262C146 330 160 380 190 420Q222 462 260 464T330 420C360 380 374 330 370 262Z" fill="{PAP}" stroke="{INK}" stroke-width=7 />
<path d="M150 300C128 290 122 330 138 352Q146 362 158 358M370 300C392 290 398 330 382 352Q374 362 362 358" fill="{PAP}" stroke="{INK}" stroke-width=6 />
<path d="M152 266C150 300 156 330 166 352C176 340 176 300 178 270ZM368 266C370 300 364 330 354 352C344 340 344 300 342 270Z" fill="{INK}"/>
<path d="M164 350C160 410 176 470 206 500Q222 486 232 512Q246 494 260 522Q274 494 288 512Q298 486 314 500C344 470 360 410 356 350C346 384 330 392 306 392Q282 380 260 390Q238 380 214 392C190 392 174 384 164 350Z" fill="{INK}" stroke="{INK}" stroke-width=5 />
<path d="M176 392Q186 440 208 472M196 404Q204 446 226 484M220 446Q230 474 246 496M344 392Q334 440 312 472M324 404Q316 446 294 484M300 446Q290 474 274 496M260 452V500M186 380l8 10M334 380l-8 10" stroke="{PAP}" stroke-width=3.6 fill=none />
<path d="M178 316C196 296 222 304 240 322L236 330C220 318 200 314 182 326ZM342 316C324 296 298 304 280 322L284 330C300 318 320 314 338 326Z" fill="{INK}"/>
<path d="M186 340Q210 326 234 342Q210 356 186 340ZM334 340Q310 326 286 342Q310 356 334 340Z" fill="#fff6dc" stroke="{INK}" stroke-width=5 /><circle cx=214 cy=340 r=6 fill="{INK}"/><circle cx=306 cy=340 r=6 fill="{INK}"/>
<path d="M190 356Q210 368 232 356M194 364Q210 374 228 364M330 356Q310 368 288 356M326 364Q310 374 292 364M206 286Q232 292 246 304M314 286Q288 292 274 304M226 276Q250 284 260 296Q270 284 294 276M250 312V326M270 312V326" stroke="{INK}" stroke-width=3.6 fill=none />
<path d="M250 326C250 350 244 368 234 384Q242 396 260 394Q278 396 286 384C276 368 270 350 270 326" fill="{PAP}" stroke="{INK}" stroke-width=5 /><path d="M264 338L278 384M270 340L282 378" stroke="{INK}" stroke-width=3 />
<path d="M220 440C226 408 294 408 300 440C286 428 234 428 220 440Z" fill="{RED}" stroke="{PAP}" stroke-width=5 /><path d="M234 424Q260 416 286 424" stroke="{PAP}" stroke-width=5 fill=none />
<path d="M168 270V262M184 420q-10 10-6 20M336 420q10 10 6 20" stroke="{INK}" stroke-width=4 fill=none />
<path d="M146 262L160 246L180 260L202 244L226 260L250 244L276 260L300 244L322 260L344 244L374 262Q260 284 146 262Z" fill="{INK}"/>
<path d="M196 250H324L304 226H280V208H324L340 190H214C186 190 190 206 226 208H240V226H216Z" fill="{INK}" stroke="{INK}" stroke-width=4 /><path d="M226 200H318" stroke="{PAP}" stroke-width=4 />
<g transform="translate(300 172) rotate(-32)"><path d="M0 0L104-6" stroke="{INK}" stroke-width=15 /><path d="M0 0L104-6" stroke="{GOLD}" stroke-width=7 /><rect x=-26 y=-34 width=36 height=62 rx=4 fill="{BLUE}" stroke="{INK}" stroke-width=6 /></g>
<path d="M388 96C402 84 424 86 430 104S416 132 402 124S380 108 388 96Z" fill="{PAP}" stroke="{INK}" stroke-width=5 /><path d="M430 108C470 110 494 132 500 172L470 184C462 158 446 142 418 136Z" fill="{RED}" stroke="{INK}" stroke-width=5 />
<path d="M250 180l-16-32M276 176l-2-40M222 188l-30-20M300 184l10-20" stroke="{RED}" stroke-width=8 /><path d="M200 140l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="{GOLD}" stroke="{INK}" stroke-width=3.5 /></svg>'''
cap=lambda L:re.search(r'<svg class=dc.*?</svg>',s,re.S).group(0).replace('>Y</text>',f'>{L}</text>')
p1=f'''<div class="p l" style="padding:52px 60px">{corners}<h1 class=b style="font-size:70px">Caput Tonans</h1><h2 style="margin:0"><span class=red>the Head that Thunders</span></h2>{fig}<div class=ban>THERE IS A SMITH WITHIN</div></div>'''
row=lambda i,t:f'<div class=q><svg viewBox="0 0 80 80" fill=none stroke="{INK}" stroke-width=5 stroke-linejoin=round stroke-linecap=round>{i}</svg><p>{t}</p></div>'
eye=f'<path d="M6 42Q40 10 74 42Q40 70 6 42Z"/><circle cx=40 cy=40 r=11 fill="{INK}"/><path d="M12 72L70 10" stroke="{RED}" stroke-width=8 />'
ham=f'<path d="M12 70L46 32"/><rect x=30 y=8 width=40 height=24 transform="rotate(42 50 20)" fill="{BLUE}"/><path d="M10 26l-4-12M22 20V6" stroke="{RED}"/>'
cup=f'<path d="M18 12H62L54 46H26ZM40 46V66M24 68H56"/><path d="M22 26H58" stroke="{BLUE}" stroke-width=7 />'
p2=f'''<div class="p r" style="padding:52px 64px">{corners}<h1 class=b style="font-size:46px;margin-top:22px">Signa Morbi</h1><h2 class=red style="margin-bottom:6px">by these signs shalt thou know it</h2><div class=rule></div>
<p>{cap('H')}omo cum Capite Tonante is a sorry thing to see. He sitteth in tenebris, he curseth the bells, and he maketh of his wife's best pillow a hat.</p>
{row(ham,'<b class=red>Primum:</b> caput goeth <i>boom, boom,</i> as malleus super anvilum.')}
{row(eye,'<b class=red>Secundum:</b> patiens fleeth ab luce, and calleth the candle a devil.')}
{row(cup,'<b class=red>Tertium:</b> but if he drinketh the whole well and is not filled, <i>non est Tonans.</i> Turn the page to <span class=red>Caput Vinosum,</span> and ask him about the wedding.')}</div>'''
ing=lambda k,n:f'<div>{sg(SYM[k],128)}<div class=n>{n}</div></div>'
step=lambda k,t:f'<div class=q>{sg(SYM[k],62)}<p>{t}</p></div>'
p3=f'''<div class="p l" style="padding:52px 64px">{corners}<h1 class=b style="font-size:46px;margin-top:22px">Remedium</h1><h2 class=red style="margin-bottom:6px">nothing is named here, for the cook can read</h2><div class=rule></div>
<div class=big>{ing('willow','I I')}<span>+</span>{ing('vinegar','I')}</div><div class=hand style="position:absolute;right:30px;top:352px;width:150px;font-size:27px;text-align:left">sour! It is only vinegar.</div><div class=rule style="margin-top:44px"></div>
{step('water','Drown the first in water till it is ashamed of itself.')}{step('fire','Boil it slowly, dum paternoster quinquies dicitur, and once more if thou speakest fast.')}{step('moon','Let it stand una nocte. Add the second. Do not smell it.')}
<p style="text-align:center;margin-top:18px"><i>To be drunk in one draught, with the eyes shut<br>and the purse open.</i></p></div>'''
cell=lambda k,t,c='':f'<div class="{c}">{sg(SYM[k],74)}<i>{t}</i></div>'
p4=f'''<div class="p r" style="padding:52px 64px">{corners}<h1 class=b style="font-size:46px;margin-top:22px">Dicta Magistri</h1><h2 class=red style="margin-bottom:6px">what the Master was wont to say</h2><div class=rule></div>
<p><span class=red>¶</span> <i>Being asked why the head thundereth, he said:</i> “Because it is empty, and the smith liketh the echo.”</p>
<p><span class=red>¶</span> <i>To a man who was healed and would not pay, he said:</i> “I can put the smith back.”</p>
<h1 class=b style="font-size:38px;margin-top:16px">Tabula Signorum</h1>
<div class=tab>{cell('salt','salt')}{cell('honey','honey')}{cell('garlic','garlic')}{cell('sun','one day')}{cell('moon','one night')}{cell('willow','bark of the w','sm')}</div>
<div class=hand style="font-size:27px;margin:20px 0 0 40px;width:430px">Copy the signs while you can. He burned<br>the other table himself. I saw him do it.</div></div>'''
css='''<style>#b{height:930px}.s{fill:none;stroke:#1d120a;stroke-width:5.5;stroke-linejoin:round;stroke-linecap:round;flex:none}.p>*{position:relative}.p>svg:first-child{position:absolute}
.p p,.q p{font-size:29px;line-height:1.24}.ban{margin:6px auto 0;width:460px;text-align:center;font:27px S;letter-spacing:1px;white-space:nowrap;border:4px solid #1d120a;padding:8px;background:#f0ddb0}.q{display:flex;gap:20px;align-items:center;margin:13px 0}.q p{margin:0;text-align:left}.q>svg{flex:none;width:78px;height:78px}.q .s{width:62px!important;height:62px!important}
.big{display:flex;justify-content:center;gap:44px;align-items:center;margin:30px 0 0}.big span{font:80px F;margin-top:-40px}.n{text-align:center;font:46px S;color:#b3130c}.tab{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center;margin-top:12px}.tab .s{display:block;margin:0 auto 2px}
.sm{position:relative}.sm:after{content:"";position:absolute;left:46%;top:48%;width:120px;height:64px;background:#1d120a;border-radius:52% 48% 60% 40%/50% 62% 38% 50%;filter:url(#burn) blur(1px)}.p.r .m{display:none}</style>'''
page=lambda a,b:f'{head}{css}<div id=b>{paper}{a}{b}</div>'
open('ct1.html','w').write(page(p1,p2)); open('ct2.html','w').write(page(p3,p4))
from playwright.sync_api import sync_playwright
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000})
    for n in(1,2):
        q.goto(f"file:///tmp/t/book/ct{n}.html"); q.wait_for_timeout(1200); im.append(cv2.imdecode(np.frombuffer(q.screenshot(),np.uint8),1))
    b.close()
cv2.imwrite('caput-tonans-4-pages.png',np.vstack(im))
