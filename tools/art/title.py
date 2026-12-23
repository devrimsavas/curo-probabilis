import re
_s=open('pot.py').read(); exec(_s[:_s.index("open('pot.html','w')")])
d2=open('d2.py').read(); a=d2.index('<g stroke-linejoin=round stroke-linecap=round>\n<path d="M206 650'); e=d2.index('</g><path d="M10 684L-30',a)
doctor=eval("f'''"+d2[a:e]+"</g>'''")
GR='#1f7a3a'; SK='#f0c492'
def pic(x,y,s,k,rot=0): return f'<g transform="translate({x} {y}) scale({s}) rotate({rot})">{T[k]}</g>'
def band(x1,y1,x2,y2,n):
    g=''
    for i in range(n):
        cx=x1+(x2-x1)*(i+.5)/n; cy=y1+(y2-y1)*(i+.5)/n; hx,hy=((x2-x1)/n/2,17) if y1==y2 else (17,(y2-y1)/n/2)
        g+=f'<path d="M{cx-hx:.1f} {cy}L{cx} {cy-hy:.1f}L{cx+hx:.1f} {cy}L{cx} {cy+hy:.1f}Z" fill="{[RED,GOLD][i%2]}" {st(3)}/><circle cx="{cx}" cy="{cy}" r="4.5" fill="{PAP}" {st(2)}/>'
    return g
frame=f'''<path d="M4 4H896V846H4Z" fill="{BLUE}" {st(7)}/>{band(38,21,862,21,16)}{band(38,829,862,829,16)}{band(21,38,21,812,15)}{band(879,38,879,812,15)}
<g fill="{GOLD}" {st(4)}><circle cx="21" cy="21" r="15"/><circle cx="879" cy="21" r="15"/><circle cx="21" cy="829" r="15"/><circle cx="879" cy="829" r="15"/></g><path d="M38 38H862V812H38Z" fill="#ecd7a4" {st(6)}/>'''
floor=''.join(f'<path d="M{38+i*51.5} 770H{38+(i+1)*51.5}V812H{38+i*51.5}Z" fill="{[RED,PAP][i%2]}" {st(3.5)}/>' for i in range(16))
# the house of the sick man: a yellow arch like the old miniatures
house=f'''<path d="M60 770V250C60 130 150 70 262 70S464 130 464 236L430 236C430 170 360 118 262 118S108 180 108 260V770Z" fill="{GOLD}" {st(6)}/>
<path d="M76 770V250C76 142 160 86 262 86S448 142 448 236M94 770V256C94 170 170 104 262 104S438 160 438 236" fill="none" stroke="{RED}" stroke-width="4"/>
<path d="M60 330H108M60 344H108M60 480H108M60 494H108M60 630H108M60 644H108M118 128L146 160M130 118L156 152M262 70V118M276 70V118M396 108L372 140M408 116L384 148" fill="none" {st(3.5)}/>
<path d="M38 38H470V96C420 60 340 44 262 46S90 90 60 190L38 210Z" fill="{RED}" {st(5)}/><path d="M440 236H472V262L456 276L436 262Z" fill="{BLUE}" {st(5)}/>'''
G2=lambda d,f,w=5: f'<path d="{d}" fill="{f}" {st(w)}/>'
bolt2=lambda x,y,q,c: f'<path transform="translate({x} {y}) rotate({q}) scale(.62)" d="M0 0L26-38L16-42L44-92L-8-46L6-40Z" fill="{c}" {st(7)}/>'
patient=f'''{G2("M128 770V560H236V770Z",BR,6)}{''.join(f'<path d="{arch(x,640,44,112,.4)}" fill="{INK}"/>' for x in(146,))}{G2("M118 540C118 520 140 520 140 540V600H118Z",GOLD)}
{G2("M416 742C440 738 470 748 506 770H410Z",INK)}{G2("M392 742C416 738 440 748 470 770H380Z",INK)}
{G2("M262 446C226 470 206 540 206 640L214 770H432C446 720 452 680 446 636C440 604 412 598 388 598L382 474C366 452 344 440 318 438Z",RED,6)}
<path d="M250 500Q232 590 246 760M280 610Q268 690 286 760M330 620Q326 700 340 762M388 600Q300 590 262 560M404 632Q410 700 392 762M300 470Q290 540 306 580" fill="none" {st(4)}/><path d="M214 752Q320 768 434 750" fill="none" stroke="{GOLD}" stroke-width="8"/>
{G2("M296 416V446Q322 470 352 446V416Z",SK)}<path d="M276 446Q322 486 372 450" fill="none" stroke="{GOLD}" stroke-width="10"/>
{G2("M352 470C392 474 420 520 430 560L472 566L468 594C430 602 400 596 384 580C362 556 344 510 352 470Z",GR)}<path d="M374 500Q392 540 412 572" fill="none" {st(3.5)}/>
{G2("M468 564C486 556 504 560 520 566L524 576L506 578L522 586L500 596C486 598 474 596 466 592Z",SK,4)}

<path d="M272 330C250 340 246 372 256 384C242 396 250 420 266 424C280 432 296 424 296 410L300 320Z" fill="{GOLD}" {st(5)}/><path d="M262 352q16 4 10 18M264 390q18 0 14 18" fill="none" {st(3.5)}/>
{G2("M278 300C270 350 280 396 312 424C332 438 356 430 368 408C376 392 380 372 380 356L388 346C384 336 380 330 380 320C382 290 366 262 330 260C300 260 282 276 278 300Z",SK,5.5)}
{G2("M274 312C268 262 296 232 334 234C370 236 390 262 386 304Q330 288 274 312Z",PAP,5.5)}<path d="M276 296Q330 270 386 288M284 270Q330 250 378 268M316 236Q308 262 316 296" fill="none" {st(3.5)}/>{G2("M276 296C256 280 240 284 236 296C248 300 256 306 274 308C256 316 250 330 252 340C266 336 276 326 280 312Z",PAP)}
<path d="M306 332Q318 318 334 328M352 326Q364 318 376 328" fill="none" {st(4.5)}/>{G2("M306 348Q320 334 336 348Q320 358 306 348Z","#fff6dc",3.5)}{G2("M352 346Q364 334 378 345Q364 356 352 346Z","#fff6dc",3.5)}<circle cx="327" cy="347" r="4.5" fill="{INK}"/><circle cx="370" cy="345" r="4.5" fill="{INK}"/>
<path d="M346 344C352 362 356 370 352 378Q344 382 338 376" fill="none" stroke="{RED}" stroke-width="4.5"/><circle cx="308" cy="376" r="13" fill="{RED}" opacity=".45"/>
{G2("M326 398Q346 384 364 396Q360 420 344 420Q330 418 326 398Z","#5a0906",4)}{G2("M338 408Q350 402 358 408C364 420 362 434 354 436C344 434 340 420 338 408Z","#e0442f",4)}<path d="M300 366q-8 8-4 14" fill="none" {st(3)}/>
{G2("M264 462C226 460 196 430 184 396C178 372 196 350 224 330L250 354C234 372 230 384 240 398C252 414 276 424 296 446Z",GR)}<path d="M206 384Q222 420 262 440" fill="none" {st(3.5)}/>
{G2("M222 332C228 306 240 292 262 282L274 286L262 298L282 296L266 308L282 312L264 320C262 338 254 348 246 354Z",SK,4)}
{bolt2(262,232,-34,GOLD)}{bolt2(312,216,-12,RED)}{bolt2(366,226,16,GOLD)}'''
bar=f'''<path d="M476 60H846V72H476Z" fill="{BR}" {st(4)}/><g fill="none" {st(3.5)}><path d="M508 72V118M592 72V104M822 72V120"/></g>{pic(508,210,.8,"garlic")}<g transform="translate(592 100) scale(.8 -.8)">{T["thyme"].split("<g transform=\"translate(0 6)\">")[0]}</g>{pic(822,212,.8,"vinegar")}'''
star2=''.join(f'<path d="M{x} {y-7}V{y+7}M{x-7} {y}H{x+7}" stroke="{RED}" stroke-width="3.5"/>' for x,y in((566,250),(150,250),(150,520),(836,420),(150,430)))
mini=f'''<svg viewBox="0 0 900 850" style="position:absolute;left:38px;top:36px;width:886px;height:auto" stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="mc"><path d="M38 38H862V812H38Z"/></clipPath></defs>{frame}<g clip-path="url(#mc)">{floor}{house}{star2}{bar}{patient}</g>
<g transform="translate(372 -72) scale(1.25)">{doctor}</g><g><circle cx="497" cy="546" r="21" fill="{GOLD}" {st(5)}/><path d="M497 534V558M485 546H509" {st(4)}/></g>
<path d="M34 812H866" {st(6)}/></svg>'''
def big(t,c,d,f): return ribbon(t,c,d,f).replace('class=rib','class=rib style="display:block;width:340px;flex:none;margin:0 auto 6px"')
right=f'''<div style="position:absolute;left:938px;top:36px;width:462px;height:858px;text-align:center">
<svg viewBox="0 0 462 330" style="display:block;width:462px;overflow:visible"><g font-family="B" text-anchor="middle" fill="{INK}"><text x="231" y="104" font-size="102">For <tspan fill="{RED}">Gold,</tspan></text><text x="231" y="212" font-size="102">&amp; for <tspan fill="{BLUE}">Good</tspan></text></g>
<path d="M40 250Q136 236 200 250M262 250Q330 264 422 250" fill="none" {st(4)}/><circle cx="231" cy="250" r="19" fill="none" {st(4.5)}/><path d="M231 231L247 260H215Z" fill="{GOLD}" {st(3.5)}/></svg>
<div style="font-size:29px;line-height:1.2;margin:-44px 20px 34px"><i>being the true practice of a beaked doctor, his cauldron, and his raven</i></div>
{big("Open the Shop",RED,"#6e0b07",1)}{big("Return to It",BLUE,"#0f2563",0)}
<div style="font-size:31px;margin-top:22px;display:flex;justify-content:center;gap:44px"><span><b class=red>¶</b> Music</span><span><b class=red>¶</b> About</span></div>
<div style="font:46px/1.1 DL;color:#b3130c;-webkit-text-stroke:.6px #b3130c;transform:rotate(-3deg);margin-top:40px">he cured me, I think</div></div>'''
css+='<style>@font-face{font-family:DL;src:url(node_modules/@fontsource/mrs-saint-delafield/files/mrs-saint-delafield-latin-400-normal.woff2)}</style>'
if __name__=='__main__':
    print(len(paper),paper[:1500])
    open('title.html','w').write(f'{head}{css}<div id=b>{paper}{mini}{right}</div>')
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(); q=b.new_page(viewport={"width":1500,"height":1000}); q.goto("file:///tmp/t/book/title.html"); q.wait_for_timeout(1200); q.screenshot(path='alchemist-title.png'); b.close()
