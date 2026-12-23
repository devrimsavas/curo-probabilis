# Renders every picture of the game to public/art and the signs to src/signs.json
import re,json,sys
_s=open('title.py').read(); exec(_s[:_s.index("if __name__")]); minis=mini
exec(open('man.py').read().split("p1=f'''")[0].split("exec(src[:src.index(\"open('door.html','w')\")])")[1])
_d=open('dc.py').read(); exec(_d[_d.index("cx,cy,R="):_d.index("cap=lambda")]); emblem=emb
OUT='/home/claude/curo-probabilis/public/art/'
SK='#e3b583'; WH='#fff6dc'
def window(): # night city behind every caller
    a=door[:door.index('<path d="M180 340C160')]; return a.replace('width:470px','width:500px')
def tunic(c1,c2,belt=GOLD,trim=GOLD):
    f=both5(f'<path d="M158 332C132 376 128 424 146 460L216 446L208 412L184 408C186 388 192 370 200 352Z" fill="{c2}" {st()}/><path d="M150 372Q148 410 160 444M172 372Q168 398 174 424" fill="none" {st(3.5)}/>')
    return f'''<path d="M250 270C202 274 166 296 154 338L134 536Q250 554 366 536L346 338C334 296 298 274 250 270Z" fill="{c1}" {st(6)}/><path d="M190 460L176 532M222 470L216 540M278 470L284 540M310 460L324 532M212 300Q206 350 214 396M288 300Q294 350 286 396" fill="none" {st(4)}/><path d="M142 460Q250 484 358 460L360 480Q250 506 140 480Z" fill="{belt}" {st(4)}/><path d="M206 276Q250 306 294 276" fill="none" stroke="{trim}" stroke-width="9"/>{f}
<path d="M210 414C224 406 242 408 252 416C262 408 278 406 292 414L288 440C274 448 262 446 250 440C240 446 226 448 212 440Z" fill="{SK}" {st(4.5)}/><path d="M252 416L248 440M228 414l4 24M240 412l4 26M264 412l-4 26M276 414l-4 24" fill="none" {st(2.6)}/>'''
both5=lambda s:f'{s}<g transform="translate(500 0) scale(-1 1)">{s}</g>'
def shawl(c1,c2,c3):
    a=door.index('<path d="M180 340C160'); b=door.index('<path d="M250 110C196'); t=door[a:b]
    return t.replace(RED,'@1').replace(BR,'@2').replace('@1',c1).replace('@2',c2)
def face(old=0,tear=0,blush=0,stern=0,look=0):
    g=f'<path d="M250 140C218 140 206 168 208 200C210 236 228 264 250 266C272 264 290 236 292 200C294 168 282 140 250 140Z" fill="{SK}" {st(5)}/>'
    g+=f'<path d="{"M216 180L242 188M284 180L258 188" if stern else "M218 188Q228 172 242 180M282 188Q272 172 258 180"}" {st(5)} fill="none"/><path d="M219 198Q230 188 242 199Q230 206 219 198ZM281 198Q270 188 258 199Q270 206 281 198Z" fill="{WH}" {st(4)}/><circle cx="{231+look}" cy="197" r="4.4" fill="{INK}"/><circle cx="{269+look}" cy="197" r="4.4" fill="{INK}"/>'
    g+=f'<path d="M250 200C248 214 242 222 240 228Q250 234 259 228" fill="none" stroke="{RED}" stroke-width="4"/><path d="M236 248Q250 238 264 248Q250 252 236 248" fill="none" {st(3.5)}/>'
    if old: g+=f'<path d="M221 208Q231 216 241 208M259 208Q269 216 279 208M230 162Q250 156 270 162M234 152Q250 147 266 152M226 224Q232 234 230 244M274 224Q268 234 270 244" fill="none" {st(3)}/>'
    if blush: g+=f'<circle cx="222" cy="222" r="10" fill="{RED}" opacity=".5"/><circle cx="278" cy="222" r="10" fill="{RED}" opacity=".5"/>'
    if tear: g+=f'<path d="M222 212C216 224 217 232 222 232S228 224 222 212Z" fill="#bfe3f2" {st(2.5)}/>'
    return g
neck=f'<path d="M228 250V282Q250 298 272 282V250Z" fill="{SK}" {st(5)}/>'
veil=lambda c:door[door.index('<path d="M250 110C196'):door.index('<path d="M250 140C218')].replace(PAP,c)
hair=lambda c:f'<path d="M250 122C206 122 190 160 194 204C194 226 200 240 210 250C206 220 206 196 214 176Q250 160 286 176C294 196 294 220 290 250C300 240 306 226 306 204C310 160 294 122 250 122Z" fill="{c}" {st(5.5)}/><path d="M204 170Q198 200 206 226M296 170Q302 200 294 226M226 136Q214 148 210 164M274 136Q286 148 290 164" fill="none" {st(3)}/>'
beard=lambda c,l=0:f'<path d="M209 216C208 252 222 {282+l} 250 {292+l}C278 {282+l} 292 252 291 216C284 232 272 236 262 234Q250 226 238 234C228 236 216 232 209 216Z" fill="{c}" {st(5)}/><path d="M228 246L236 {274+l*.7:.0f}M250 256V{284+l*.8:.0f}M272 246L264 {274+l*.7:.0f}" {st(3)}/><path d="M238 244Q250 238 262 244Q250 252 238 244Z" fill="#5a0906" {st(3)}/>'
hats=dict(
 kettle=f'<path d="M170 172Q250 140 330 172L334 184Q250 158 166 184Z" fill="#7f8aa3" {st(5.5)}/><path d="M200 162C200 112 224 92 250 92S300 112 300 162Q250 146 200 162Z" fill="#7f8aa3" {st(5.5)}/><path d="M250 92V150M222 104Q214 124 214 150" fill="none" stroke="{PAP}" stroke-width="4"/>',
 wide=f'<path d="M160 186C184 160 206 150 214 128C222 98 278 98 286 128C294 150 316 160 340 186Q250 150 160 186Z" fill="{BR}" {st(6)}/><path d="M212 140Q250 124 288 140" fill="none" stroke="{GOLD}" stroke-width="7"/><path d="M196 182L214 262M304 182L286 262" {st(3)}/>',
 cap=f'<path d="M200 176C178 156 184 112 224 104C258 90 316 104 312 146C312 162 304 172 300 176Q250 156 200 176Z" fill="{RED}" {st(6)}/><path d="M200 176Q250 154 300 176L298 162Q250 142 202 162Z" fill="{GOLD}" {st(4.5)}/><path d="M290 134C312 110 330 90 336 66C318 74 292 92 280 126Z" fill="{PAP}" {st(4)}/><path d="M286 130L326 80" {st(2.6)}/>',
 hood=f'<path d="M250 100C200 100 180 150 188 206C190 240 184 262 176 282Q250 316 324 282C316 262 310 240 312 206C320 150 300 100 250 100ZM250 138C284 138 294 168 292 200C290 238 272 268 250 268S210 238 208 200C206 168 216 138 250 138Z" fill="{BLUE}" fill-rule="evenodd" {st(6)}/><path d="M250 100C270 70 310 66 340 92C346 110 340 130 326 142C330 118 316 104 292 110Z" fill="{BLUE}" {st(5)}/><path d="M176 282Q250 316 324 282" fill="none" stroke="{GOLD}" stroke-width="8"/><path d="M200 170Q192 210 200 256M300 170Q308 210 300 256" fill="none" {st(3.5)}/>',
 tonsure=f'<path d="M206 196C188 176 190 150 206 144Q202 160 212 164Q250 150 288 164Q298 160 294 144C310 150 312 176 294 196C296 184 292 176 284 172Q250 162 216 172C208 176 204 184 206 196Z" fill="{BR}" {st(5)}/><path d="M212 146C216 126 232 118 250 118S284 126 288 146Q250 138 212 146Z" fill="{SK}" {st(5)}/>',
 lady=f'<path d="M202 170C190 210 196 240 186 268C178 300 186 340 182 372L204 372C206 330 212 300 212 270C208 240 204 210 208 184ZM298 170C310 210 304 240 314 268C322 300 314 340 318 372L296 372C294 330 288 300 288 270C292 240 296 210 292 184Z" fill="{GOLD}" {st(5)}/><path d="M190 270l18 8M186 300l22 8M184 332l22 6M310 270l-18 8M314 300l-22 8M316 332l-22 6" {st(3.5)}/><path d="M204 178C204 150 224 136 250 136S296 150 296 178Q250 160 204 178Z" fill="{GOLD}" {st(4)}/><path d="M196 152L192 112q10-10 19 0q10-10 19 0q10-10 20 0q10-10 20 0q10-10 19 0q10-10 19 0L304 152Q250 128 196 152Z" fill="{PAP}" {st(5.5)}/><path d="M202 156C202 210 214 262 250 280C286 262 298 210 298 156" fill="none" stroke="{INK}" stroke-width="13"/><path d="M202 156C202 210 214 262 250 280C286 262 298 210 298 156" fill="none" stroke="{PAP}" stroke-width="7"/>')
lan=door[door.index('<g transform="translate(366 470)">'):]; lan=lan[:lan.index('</g>')+4]
P=dict(
 marthe=shawl(RED,BR,0)+veil(PAP)+face(1,1)+lan,
 klaus=neck+tunic(BLUE,'#7f8aa3')+hair(BR)+face(0,0,0,1)+beard(BR)+hats['kettle']+f'<path d="M388 540V120" stroke="{INK}" stroke-width="17"/><path d="M388 540V120" stroke="{BR}" stroke-width="8"/><path d="M388 60L376 112L346 104Q340 140 352 160L380 150V176H396V150L424 134Q410 126 400 112Z" fill="#c9d0dc" {st(5)}/>',
 anselm=neck+tunic(BR,BR,PAP,PAP)+face(0,0,1)+hats['tonsure']+f'<path d="M236 480V530M244 484V526" stroke="{PAP}" stroke-width="5"/>',
 jost=neck+tunic(GR,RED)+hair(INK)+face(0,0,1,1)+beard(INK)+hats['cap']+f'<g transform="translate(318 500)"><path d="M-22-26C-40 0-36 28 0 28S40 0 22-26Z" fill="{BR}" {st(5)}/><path d="M-26-26H26" stroke="{GOLD}" stroke-width="8"/><circle r="9" cy="6" fill="{GOLD}" {st(3)}/></g>',
 ilse=neck+tunic('#8f1d5a',GR)+face(0,0,1,0,4)+hats['lady'],
 veit=neck+tunic('#7f8aa3',BLUE,BR,PAP)+hair('#e9e3d2')+face(1)+beard('#e9e3d2',44)+hats['wide']+f'<path d="M116 548L148 130" stroke="{INK}" stroke-width="18"/><path d="M116 548L148 130" stroke="{BR}" stroke-width="8"/>',
 ursel=shawl(GR,'#5a2418',0)+veil('#e0a100')+face(1),
 lutz=neck+tunic(RED,BLUE)+hair(GOLD)+face(0,0,0,0,-3)+hats['hood']+f'<g transform="rotate(-10 180 500)"><path d="M150 470H214V530H150Z" fill="{GOLD}" {st(5)}/><path d="M160 470V530M172 488H204M172 500H204" {st(3)}/></g>')
def person(k): w=window(); return w+f'<g clip-path="url(#pc)"><defs><clipPath id="pc"><path d="M-40-20H540V544H-40Z"/></clipPath></defs>{P[k]}</g></svg>'
potimg=pot.replace(steam,''); a=potimg.index('<ellipse cx="300" cy="338" rx="154"'); b=potimg.index('</g>',a)+4; potimg=potimg[:a]+potimg[b:]
sky=''.join(f'<path d="M250 420L{250+500*math.cos(-math.pi*(q+.2)/9):.0f} {420+500*math.sin(-math.pi*(q+.2)/9):.0f}L{250+500*math.cos(-math.pi*(q+.7)/9):.0f} {420+500*math.sin(-math.pi*(q+.7)/9):.0f}Z" fill="{GOLD}"/>' for q in range(9))
rv=raven[raven.index('>')+1:]
morning=f'''<svg viewBox="0 0 500 560" style="display:block;width:500px;overflow:visible" stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="k"><path d="{ai}"/></clipPath></defs>{pinn(28,60,540)}{pinn(472,60,540)}<path d="{al}" fill="{RED}" {st(6)}/><path d="{ai}" fill="{PAP}" {st(6)}/><g clip-path="url(#k)">{sky}<circle cx="250" cy="430" r="92" fill="{GOLD}" {st(6)}/><circle cx="250" cy="430" r="74" fill="none" {st(3)} stroke-dasharray="3 9"/>{tower(92,40,400,540)}{tower(136,30,440,540)}{tower(330,34,420,540)}{tower(368,46,380,540)}<path d="M80 484H420V545H80Z" fill="{BR}" {st(5)}/><path d="M80 510H420M150 484v26M250 484v26M350 484v26M200 510v30M300 510v30" {st(4)}/></g>
<g transform="translate(262 484) scale(2.05)" {st(4)}>{rv}</g><g transform="translate(78 372) rotate(-8)"><path d="M-46-28Q0-34 46-28V28Q0 34-46 28Z" fill="{PAP}" {st(5)}/><path d="M-46-28L0 8L46-28" fill="none" {st(4)}/><circle cy="8" r="13" fill="{RED}" {st(4)}/></g></svg>'''
bottle=f'''<svg viewBox="0 0 500 560" style="display:block;width:500px;overflow:visible" stroke-linejoin="round" stroke-linecap="round">{''.join(f'<path d="M250 300L{250+q[0]*math.cos(i*math.pi/12-.06):.0f} {300+q[0]*math.sin(i*math.pi/12-.06):.0f}L{250+q[1]*math.cos(i*math.pi/12):.0f} {300+q[1]*math.sin(i*math.pi/12):.0f}L{250+q[0]*math.cos(i*math.pi/12+.06):.0f} {300+q[0]*math.sin(i*math.pi/12+.06):.0f}Z" fill="{[GOLD,RED][i%2]}" {st(3.5)}/>' for i in range(24) for q in [((200,245),(200,225))[i%2]])}<circle cx="250" cy="300" r="196" fill="{PAP}" {st(6)}/><circle cx="250" cy="300" r="180" fill="none" {st(3)}/>
<path d="M222 130H278V226C346 244 380 300 368 366C358 424 312 446 250 446S142 424 132 366C120 300 154 244 222 226Z" fill="{WH}" {st(8)}/><path d="M140 318Q194 296 250 318T360 318C376 380 340 436 250 436S124 380 140 318Z" fill="{RED}"/><path d="M140 318Q194 296 250 318T360 318" fill="none" {st(5)}/><g fill="{GOLD}" {st(3)}><circle cx="190" cy="370" r="9"/><circle cx="300" cy="352" r="7"/><circle cx="324" cy="392" r="10"/><circle cx="232" cy="410" r="6"/></g><path d="M158 300Q176 262 214 248" fill="none" stroke="{INK}" stroke-width="4"/><path d="M226 132L222 100Q250 90 278 100L274 132Z" fill="{BR}" {st(6)}/><path d="M218 168Q250 178 282 168" fill="none" stroke="{GOLD}" stroke-width="9"/><path d="M282 170L330 200L314 246L270 214Z" fill="{PAP}" {st(5)}/><path d="M290 196l22 14M286 208l20 13" {st(3)}/></svg>'''
jar=lambda k:f'<svg viewBox="-75 -122 150 132" style="display:block;width:150px;overflow:visible" stroke-linejoin="round" stroke-linecap="round">{T[k]}</svg>'
page=lambda side:f'<div class="p {side}" style="width:710px;height:930px;padding:0;background-color:#e6cf9c;overflow:hidden">{corners}</div>'
J={'title':(minis.replace('position:absolute;left:38px;top:36px;width:886px','display:block;width:886px'),1.35),'emblem':(emblem,1.6),'man':(man,1.6),'pot':(potimg,1.6),'morning':(morning,1.5),'bottle':(bottle,1.5)}
J.update({'who-'+k:(person(k),1.6) for k in P}); J.update({'jar-'+k:(jar(k),2) for k in T})
if __name__=='__main__':
    only=sys.argv[1:]
    json.dump(SYM,open('/home/claude/curo-probabilis/src/signs.json','w'),indent=1)
    from playwright.sync_api import sync_playwright
    import io
    from PIL import Image
    with sync_playwright() as p:
        b=p.chromium.launch()
        def shot(name,html,scale,pad,css2='',q=88):
            if only and not any(name.startswith(o) for o in only): return
            c=b.new_context(viewport={"width":1600,"height":1100},device_scale_factor=scale); g=c.new_page()
            open('x.html','w').write(f'{head}{css}<style>body{{background:none!important;display:block!important;height:auto}}#x{{display:inline-block;padding:{pad}px;filter:url(#ink)}}{css2}</style><div id=x>{html}</div>')
            g.goto('file:///tmp/t/book/x.html'); g.wait_for_timeout(700)
            im=Image.open(io.BytesIO(g.locator('#x').screenshot(omit_background=True))); im.save(OUT+name+'.webp',quality=q,method=6); print(name,im.size); c.close()
        for k,(h,s) in J.items(): shot(k,h,s,14 if not k.startswith('jar') else 4)
        for side in('l','r'):
            shot('page-'+side,f'<div style="position:relative;width:1420px;height:930px;background:#e6cf9c;overflow:hidden">{paper}<div style="position:absolute;left:{0 if side=="l" else 710}px;top:0">{page(side).replace("background-color:#e6cf9c;","")}</div></div>',1.3,0,'#x{filter:none}',80)
        shot('page-title',f'<div style="position:relative;width:1420px;height:930px;background:#e6cf9c;overflow:hidden">{paper}</div>',1.2,0,'#x{filter:none}',80)
        b.close()
