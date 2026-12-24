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
# ---- the second wave: signs of the new causes, eight more callers, two more emblems
SYM.update({
 'worm':'<path d="M12 46C6 34 16 26 24 32C32 38 40 34 38 24C36 14 46 8 52 16"/><path d="M12 46q4 8 12 6M50 24l4-8M20 20h.1M46 42h.1"/>',
 'cold':'<path d="M31 7V55M10 19L52 43M52 19L10 43M24 12l7 7 7-7M24 50l7-7 7 7"/>',
 'rage':'<path d="M7 14V28L15 38L23 28L31 38L39 28L47 38L55 28V14M7 50L15 42M55 50L47 42M23 48V52M39 48V52"/>',
 'blood':'<path d="M31 6C20 23 13 31 13 40A18 18 0 0 0 49 40C49 31 42 23 31 6Z"/><path d="M31 28V48M22 38H40"/>',
 'smoke':'<path d="M14 54C6 42 22 34 14 22C10 16 12 10 16 7M31 54C23 42 39 34 31 22C27 16 29 10 33 7M48 54C40 42 56 34 48 22C44 16 46 10 50 7"/>',
 'script':'<path d="M9 12H49M9 24H49M9 36H32M9 48H24"/><path d="M34 54L38 42L54 26L58 32L42 48Z"/>',
 'envy':'<path d="M5 31Q31 8 57 31Q31 54 5 31Z"/><circle cx="43" cy="31" r="8"/><path d="M43 31h.1M12 12L20 18M31 6V13"/>'})
SYM.update({
 'word':'<path d="M8 10H54V38H30L18 52V38H8Z"/><path d="M20 18L42 30M42 18L20 30"/>',
 'dust':'<path d="M6 40Q18 26 31 40T56 40M6 54Q18 40 31 54T56 54"/><path d="M14 20h.1M26 10h.1M36 24h.1M48 14h.1" stroke-width="9"/>',
 'fright':'<path d="M34 4L14 34H30L24 58L48 24H32Z"/>',
 'frog':'<path d="M8 40C8 22 54 22 54 40C54 54 8 54 8 40Z"/><circle cx="18" cy="20" r="8"/><circle cx="44" cy="20" r="8"/><path d="M18 42Q31 50 44 42"/>',
 'empty':'<path d="M6 28H56C56 46 46 54 31 54S6 46 6 28Z"/><path d="M31 6V18M25 12H37" opacity="0"/><path d="M18 14Q31 4 44 14"/>',
 'eel':'<path d="M8 50C24 56 22 34 32 34S42 50 50 42S50 14 38 12C28 10 24 20 30 24"/><path d="M38 20h.1" stroke-width="8"/>',
 'wind':'<path d="M6 22H38C50 22 50 6 39 8M6 34H48C60 34 58 52 46 48M6 46H28C38 46 36 58 28 56"/>',
 'worry':'<path d="M10 10V50M20 10V50M30 10V50M40 10V50M4 40L48 18M54 46h.1"/>',
 'idle':'<path d="M16 6V56M16 34H46V56M16 20Q28 14 28 34"/>',
 'load':'<path d="M31 58V36M14 58H48M12 30C2 8 60 8 50 30C46 38 16 38 12 30Z"/>',
 'dance':'<circle cx="31" cy="10" r="6"/><path d="M31 18L28 36L12 54M28 36L46 40L42 56M10 18L30 24L52 12"/>',
 'storm':'<path d="M14 32C2 30 6 14 18 18C20 4 42 4 42 18C58 14 60 32 48 32Z"/><path d="M32 34L24 46H36L28 58"/>',
 'wool':'<path d="M20 8L4 18L12 30L17 26V56H45V26L50 30L58 18L42 8Q31 18 20 8Z"/><path d="M24 38h.1M34 32h.1M36 46h.1" stroke-width="7"/>',
 'lie':'<path d="M6 24C18 12 26 18 31 22C36 18 44 12 56 24C52 42 38 40 31 32C24 40 10 42 6 24Z"/><path d="M16 26H22M40 26H46M12 54h.1M31 50h.1M50 54h.1" stroke-width="7"/>',
 'flea':'<path d="M14 34C14 14 44 10 48 30C50 42 30 46 14 34Z"/><path d="M20 40L10 54M30 42L26 56M42 38L56 48L50 58M14 32L4 28M38 24h.1"/>',
 'scorch':'<path d="M31 18A13 13 0 1 0 31 44A13 13 0 1 0 31 18Z"/><path d="M31 4V10M31 52V58M4 31H10M52 31H58M12 12L16 16M46 46L50 50M50 12L46 16M12 50L16 46"/>'})
veil2=lambda c,b:veil(c)+f'<path d="M206 170Q250 138 294 170L296 188Q250 154 204 188Z" fill="{b}" {st(4)}/>'
LONG=lambda c:f'<path d="M204 170C186 210 190 260 172 322Q196 334 210 318C214 280 206 230 212 196ZM296 170C314 210 310 260 328 322Q304 334 290 318C286 280 294 230 288 196Z" fill="{c}" {st(5)}/><path d="M194 230Q196 280 184 314M306 230Q304 280 316 314" fill="none" {st(3)}/>'
loaf=lambda x,y:f'<g transform="translate({x} {y})"><path d="M-30 8C-34-16 34-16 30 8Q0 16-30 8Z" fill="#c98a3a" {st(4.5)}/><path d="M-14-8l5 12M0-10l3 13M14-8l1 11" {st(3)}/></g>'
bell=f'<g transform="translate(384 60)"><path d="M0-30V6" {st(6)}/><path d="M-6 4C-34 10-28 50-46 66H46C28 50 34 10 6 4Z" fill="{GOLD}" {st(6)}/><path d="M-36 54H36" {st(3)}/><circle cy="74" r="9" fill="{BR}" {st(4)}/></g>'
rat=lambda x,y,q:f'<g transform="translate({x} {y}) rotate({q})"><path d="M-24 6C-26-14 4-20 22-6L36 0L22 8Q0 16-24 6Z" fill="#7f8aa3" {st(4)}/><circle cx="12" cy="-12" r="6" fill="#d9a79a" {st(3)}/><circle cx="24" cy="-2" r="2.4" fill="{INK}"/><path d="M-24 4C-46 6-40-16-58-10" fill="none" {st(4)}/></g>'
P.update(
 hanne=shawl(BLUE,'#8a5a22',0)+veil('#fff6dc')+face(0,0,1)+f'<path d="M150 470Q250 500 350 470L342 512Q250 540 158 512Z" fill="{BR}" {st(5)}/>'+loaf(196,474)+loaf(256,482)+loaf(312,472)+f'<path d="M178 330h.1M320 356h.1M210 372h.1" stroke="#fff6dc" stroke-width="9"/>',
 hans=neck+tunic('#8a0f0a','#2a2320',INK,'#2a2320')+face(0,0,1)+hats['hood'].replace(BLUE,'#2a2320')+f'<path d="M206 184Q250 170 294 184L292 212Q272 204 262 214Q250 200 238 214Q228 204 208 212Z" fill="#2a2320" {st(4)}/><circle cx="230" cy="197" r="7" fill="{WH}" {st(2.5)}/><circle cx="270" cy="197" r="7" fill="{WH}" {st(2.5)}/><circle cx="231" cy="197" r="3.2" fill="{INK}"/><circle cx="271" cy="197" r="3.2" fill="{INK}"/><path d="M112 548V160" stroke="{INK}" stroke-width="18"/><path d="M112 548V160" stroke="{BR}" stroke-width="9"/><path d="M120 158C150 140 176 148 184 172C188 206 184 230 170 256C158 236 140 226 120 226Z" fill="#c9d0dc" {st(5.5)}/><path d="M172 160Q180 200 166 240" fill="none" {st(3)}/>',
 gregor=neck+tunic('#3f4a3a',BR,INK,PAP)+hair('#4a3a2a')+face(1,0,0)+beard('#4a3a2a',18)+hats['wide'].replace(BR,'#2a2320').replace(GOLD,PAP)+f'<path d="M392 548V210" stroke="{INK}" stroke-width="17"/><path d="M392 548V210" stroke="{BR}" stroke-width="8"/><path d="M364 212H420V148Q418 112 392 100Q366 112 364 148Z" fill="#c9d0dc" {st(5.5)}/><path d="M392 128V196" {st(3.5)}/><path d="M372 212h40" stroke="{BR}" stroke-width="9"/><path d="M366 118q20-22 48 0l-4 22q-18 12-40 0Z" fill="#5a3417" {st(3.5)}/>',
 mira=LONG('#b3480c')+neck+tunic(GOLD,GR,RED,RED)+face(0,0,1,0,3)+f'<path d="M206 176Q250 150 294 176Q290 140 250 134Q210 140 206 176Z" fill="#b3480c" {st(4)}/>'+hats['cap'].replace(RED,BLUE).replace(PAP,RED)+f'<g transform="translate(250 450) rotate(-34)"><path d="M10-9H128V9H10Z" fill="{BR}" {st(4.5)}/><path d="M124-14L160-26L166-8L130 12Z" fill="{BR}" {st(4.5)}/><path d="M20-20C-10-52-86-44-90 0S-10 52 20 20Q30 0 20-20Z" fill="#c98a3a" {st(5.5)}/><circle cx="-22" r="13" fill="{INK}"/><path d="M-68-10V10M-66-6L128-5M-66 0H128M-66 6L128 5" {st(2.2)}/></g>',
 agathe=shawl('#2a2320','#2a2320',0)+veil2('#2a2320',WH)+face(0,0,0)+f'<path d="M206 236Q210 284 178 306Q250 340 322 306Q290 284 294 236Q280 268 250 268T206 236Z" fill="{WH}" {st(5)}/><g transform="translate(250 372)"><path d="M0-30V34M-18-10H18" stroke="{GOLD}" stroke-width="9"/></g><path d="M226 330Q236 350 250 344M274 330Q264 350 250 344" fill="none" stroke="{GOLD}" stroke-width="4"/>',
 balthasar=neck+tunic('#5a6b2a','#3f4a3a',BR,GOLD)+hair(INK)+face(0,0,0,1,-4)+beard(INK,-14)+hats['wide'].replace(BR,GR).replace(GOLD,RED)+f'<path d="M96 548L122 90" stroke="{INK}" stroke-width="15"/><path d="M96 548L122 90" stroke="{BR}" stroke-width="7"/><path d="M120 108L168 96" {st(5)}/>'+rat(150,132,78)+rat(118,196,96)+f'<path d="M322 470C296 500 300 548 350 548S410 506 378 468Z" fill="#a9834f" {st(5.5)}/><path d="M318 470Q350 484 382 468" stroke="{RED}" stroke-width="8" fill="none"/><path d="M372 536C400 540 404 516 422 526" fill="none" {st(5)}/>',
 walpurga=LONG(BR)+neck+tunic('#b3480c','#fff6dc',BLUE,BLUE)+face(0,0,1,1)+f'<path d="M204 178C190 130 220 112 250 112S310 130 296 178Q250 146 204 178Z" fill="{BR}" {st(5.5)}/><path d="M206 150Q250 118 294 150" stroke="{BLUE}" stroke-width="10" fill="none"/><g transform="translate(330 432)"><path d="M-34-34H30V48H-34Z" fill="{BR}" {st(5.5)}/><path d="M30-18Q58-18 56 8T30 34" fill="none" stroke="{INK}" stroke-width="13"/><path d="M30-18Q58-18 56 8T30 34" fill="none" stroke="{GOLD}" stroke-width="5"/><path d="M-34-14H30M-34 28H30" stroke="{GOLD}" stroke-width="6"/><path d="M-40-34C-46-54-24-60-16-48C-10-64 14-62 14-46C30-56 42-40 34-32Q0-22-40-34Z" fill="{WH}" {st(4.5)}/></g>',
 kunz=neck+tunic('#7a1a4f','#5a2418',GOLD,GOLD)+face(1)+f'<path d="M212 158C214 126 234 118 250 118S286 126 288 158Q250 142 212 158Z" fill="{SK}" {st(5)}/><path d="M214 160C186 156 180 196 196 222Q206 226 210 212Q202 184 214 160ZM286 160C314 156 320 196 304 222Q294 226 290 212Q298 184 286 160Z" fill="#e9e3d2" {st(4.5)}/>'+beard('#e9e3d2',60)+f'<path d="M384 130V520" stroke="{INK}" stroke-width="13"/><path d="M384 130V520" stroke="#c9a86a" stroke-width="6"/><path d="M374 520h20l4 26h-28Z" fill="{RED}" {st(4)}/>'+bell)
def person(k): w=window(); return w+f'<g clip-path="url(#pc)"><defs><clipPath id="pc"><path d="M-40-20H540V544H-40Z"/></clipPath></defs>{P[k]}</g></svg>'
def emblem_of(text,inner,marks):
    f=''.join(flask(x,y,c,k) for (x,y),(k,c) in zip(((34,76),(486,76),(34,524),(486,524)),marks))
    return f'''<svg viewBox="0 0 520 640" style="display:block;width:560px;margin:2px auto 0;overflow:visible" stroke-linejoin="round" stroke-linecap="round"><circle cx="260" cy="320" r="226" fill="{RED}" {st(5)}/><circle cx="260" cy="320" r="214" fill="none" stroke="{GOLD}" stroke-width="4"/><circle cx="260" cy="320" r="202" fill="{PAP}" {st(5)}/>
<path id="mu" d="M260 320m-172 0a172 172 0 1 1 344 0a172 172 0 1 1-344 0" fill="none"/><text font-family="S" font-size="25" fill="{INK}"><textPath href="#mu" textLength="1064">{text}</textPath></text><circle cx="260" cy="320" r="160" fill="#e6cf9c" {st(4)}/>{inner}{f}</svg>'''
crown=lambda x,y,s:f'<g transform="translate({x} {y}) scale({s})"><path d="M-50 20L-58-26L-30-4L0-40L30-4L58-26L50 20Q0 32-50 20Z" fill="{GOLD}" {st(6)}/><circle cx="-58" cy="-28" r="7" fill="{RED}" {st(4)}/><circle cy="-44" r="8" fill="{RED}" {st(4)}/><circle cx="58" cy="-28" r="7" fill="{RED}" {st(4)}/><path d="M-46 8Q0 20 46 8" fill="none" {st(4)}/></g>'
tooth=f'''{crown(260,206,.92)}<path d="M170 252C190 216 236 236 260 240C284 236 330 216 350 252C372 292 346 330 338 362C330 402 326 442 304 442C284 442 288 384 260 380C232 384 236 442 216 442C194 442 190 402 182 362C174 330 148 292 170 252Z" fill="{WH}" {st(7)}/><path d="M192 262Q210 248 232 256M330 270Q340 300 328 330" fill="none" {st(4)}/>
<ellipse cx="268" cy="316" rx="46" ry="34" fill="{INK}"/><path d="M246 332C262 300 296 312 290 338C284 366 334 372 344 338C354 306 388 312 392 284C394 266 380 256 366 262" fill="none" stroke="{INK}" stroke-width="29"/><path d="M246 332C262 300 296 312 290 338C284 366 334 372 344 338C354 306 388 312 392 284C394 266 380 256 366 262" fill="none" stroke="{GR}" stroke-width="19"/><path d="M262 318l8 12M282 320l-10 10M296 348l-14 2M312 362l2-16M334 354l-12-8M348 326l-16-4M366 304l-8-14M390 296l-14-6" stroke="{GOLD}" stroke-width="4"/>
<path d="M376 244C352 236 334 252 332 270C346 266 350 276 362 278C380 280 388 262 376 244Z" fill="{GR}" {st(5)}/><circle cx="360" cy="256" r="6" fill="{GOLD}" {st(3)}/><path d="M334 268l-10 6 10 2M368 242l2-14M378 248l10-10" fill="none" {st(4)}/><path d="M222 296h.1M314 296h.1" {st(1)}/>'''
eye=f'''{''.join(f'<path d="M{260+R_*0+ (96)*math.cos(a-.07):.0f} {306+96*math.sin(a-.07):.0f}L{260+(r2)*math.cos(a):.0f} {306+r2*math.sin(a):.0f}L{260+96*math.cos(a+.07):.0f} {306+96*math.sin(a+.07):.0f}Z" fill="{[GOLD,RED][i%2]}" {st(3.5)}/>' for i in range(24) for a in [i*math.pi/12] for r2 in [146 if i%2==0 else 126] for R_ in [0])}<circle cx="260" cy="306" r="100" fill="{PAP}" {st(5)}/>
<path d="M150 306Q260 206 370 306Q260 406 150 306Z" fill="{WH}" {st(8)}/><circle cx="260" cy="304" r="44" fill="{BLUE}" {st(6)}/><path d="M260 304m-36 0a36 36 0 1 0 72 0a36 36 0 1 0-72 0" fill="none" stroke="{GOLD}" stroke-width="4" stroke-dasharray="3 8"/><circle cx="260" cy="304" r="20" fill="{INK}"/><path d="M266 292a8 8 0 1 0 8 10a10 10 0 0 1-8-10Z" fill="{WH}"/><path d="M164 282Q260 188 356 282M186 262l-14-16M218 240l-9-20M260 232v-22M302 240l9-20M334 262l14-16" fill="none" {st(6)}/>
<g fill="#7fb6e8" {st(4)}><path d="M208 356C198 374 200 386 208 386S218 374 208 356Z"/><path d="M260 366C248 388 250 402 260 402S272 388 260 366Z"/><path d="M312 356C302 374 304 386 312 386S322 374 312 356Z"/></g><path d="M196 414H324Q320 452 280 456V468H300V478H220V468H240V456Q200 452 196 414Z" fill="{GOLD}" {st(6)}/><path d="M206 420Q260 434 314 420" fill="none" {st(4)}/>'''
small=lambda g:f'<g transform="translate(260 320) scale(.88) translate(-260 -322)">{g}</g>'
VI='#4a2a8a'; OR='#d98a1e'
rb=lambda y,w,h,e:f'M260 {y}C{260-w*.55:.0f} {y-30} {260-w} {y-2} {260-w} {y+h*.5:.0f}S{260-w*.86:.0f} {y+h} {260-e} {y+h}'
rib=lambda *q:f'<path d="{rb(*q)}" fill="none" stroke="{INK}" stroke-width="23"/><path d="{rb(*q)}" fill="none" stroke="{WH}" stroke-width="12"/>'
mir=lambda s:f'{s}<g transform="translate(520 0) scale(-1 1)">{s}</g>'
cage=f'''<path d="M260 200C160 200 122 280 134 350C146 424 210 456 260 456S374 424 386 350C398 280 360 200 260 200Z" fill="{VI}" {st(6)}/>
{mir(rib(228,100,66,84)+rib(268,120,78,96)+rib(312,124,78,98)+rib(356,112,64,84))}<path d="M178 432H342" stroke="{INK}" stroke-width="15"/><path d="M178 432H342" stroke="{GOLD}" stroke-width="6"/>
<path d="M238 398v32M264 398v32M226 432h22M254 432h22" {st(7)}/><path d="M196 378C168 316 204 258 256 262C266 230 314 226 326 256L358 268L328 280C338 344 300 402 242 398L184 428L168 414L204 386Z" fill="{RED}" {st(7)}/><path d="M206 344C212 304 252 292 284 312C282 350 246 374 206 344Z" fill="{GOLD}" {st(5.5)}/><path d="M222 342Q246 346 268 322M216 326Q240 326 258 308" fill="none" {st(3.5)}/><circle cx="302" cy="256" r="8" fill="{WH}" {st(4)}/><circle cx="304" cy="256" r="2.5" fill="{INK}"/><path d="M326 256L358 268L328 280Z" fill="{GOLD}" {st(5)}/>
{crown(260,196,.8)}'''
kettle2=f'''<g transform="rotate(38 260 320)"><path d="M250 474V262" {st(20)}/><path d="M250 474V262" stroke="{GOLD}" stroke-width="10"/><ellipse cx="250" cy="216" rx="25" ry="38" fill="{GOLD}" {st(6)}/></g><g transform="rotate(-38 260 320)"><path d="M270 474V262" {st(20)}/><path d="M270 474V262" stroke="{GOLD}" stroke-width="10"/><path d="M248 178V222Q248 254 270 254T292 222V178L282 178V218H275V178H265V218H258V178Z" fill="{GOLD}" {st(5)}/></g>
<path d="M176 424L160 456M344 424L360 456" stroke="{INK}" stroke-width="20"/><path d="M158 268C128 330 144 440 260 440S392 330 362 268Z" fill="{OR}" {st(7)}/><path d="M146 262Q260 238 374 262Q382 284 366 288Q260 308 154 288Q138 284 146 262Z" fill="{RED}" {st(6)}/><path d="M166 312Q160 350 176 382" fill="none" stroke="{WH}" stroke-width="8"/>
<path d="M196 330Q214 314 234 330M324 330Q306 314 286 330" fill="none" {st(6)}/><circle cx="216" cy="342" r="8" fill="{INK}"/><circle cx="304" cy="342" r="8" fill="{INK}"/><path d="M206 372Q260 424 314 372Q260 386 206 372Z" fill="{RED}" {st(5)}/><path d="M226 384L230 394L240 388M296 383L290 394L280 388" fill="{WH}" {st(3)}/><circle cx="188" cy="364" r="11" fill="{RED}" opacity=".7"/><circle cx="332" cy="364" r="11" fill="{RED}" opacity=".7"/>
{crown(260,232,.8)}'''
bn=lambda d,w=20:f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}"/><path d="{d}" fill="none" stroke="{WH}" stroke-width="{w-10}"/>'
kn=lambda x,y,r=9:f'<circle cx="{x}" cy="{y}" r="{r}" fill="{WH}" {st(4.5)}/>'
bones2=f'''<path d="M130 436Q260 462 390 436L376 452Q260 476 144 452Z" fill="{GR}" {st(5)}/>
{bn("M250 366L206 398L226 442")}{bn("M226 442L198 446")}{bn("M272 366L330 372L338 318")}{bn("M338 318L366 312")}{kn(206,398)}{kn(330,372)}{kn(250,366)}{kn(272,366)}
<path d="M226 350Q260 336 296 350L286 376Q260 366 238 376Z" fill="{WH}" {st(5)}/>{bn("M260 270V352",22)}{bn("M222 286Q260 268 298 286",16)}{bn("M224 306Q260 292 296 306",16)}{bn("M230 326Q260 314 290 326",15)}
{bn("M224 284L176 300L160 250")}{bn("M298 284L346 262L366 212")}{kn(176,300)}{kn(346,262)}{kn(224,284)}{kn(298,284)}{bn("M160 250L146 236M160 250L162 230M160 250L174 236",13)}{bn("M366 212L354 196M366 212L370 192M366 212L384 202",13)}
<path d="M224 222C222 184 298 184 296 222C296 238 288 244 286 252V266H234V252C230 244 224 238 224 222Z" fill="{WH}" {st(6)}/><circle cx="245" cy="224" r="10" fill="{INK}"/><circle cx="276" cy="224" r="10" fill="{INK}"/><path d="M260 236l-5 9h10ZM246 254v11M260 254v11M274 254v11" {st(3.5)}/>{crown(260,190,.62)}
<g fill="{RED}" {st(4)}><path d="M142 366v-36l26-8v34" fill="none"/><circle cx="134" cy="368" r="9"/><circle cx="160" cy="358" r="9"/><path d="M376 404v-34" fill="none"/><circle cx="368" cy="406" r="9"/></g>'''
hand2=f'''<path d="M206 472V410C180 388 162 356 150 330C142 310 162 298 176 314L200 344V228C200 206 226 206 228 228V300V204C228 180 256 180 258 204V298V212C258 190 286 190 288 212V304V240C288 220 314 220 314 240V350C314 384 304 400 296 412V472Z" fill="{SK}" {st(7)}/><path d="M198 440H304L310 482Q256 494 192 482Z" fill="{BLUE}" {st(6)}/><path d="M196 456Q256 468 306 456" fill="none" stroke="{GOLD}" stroke-width="7"/>
<path d="M206 366Q240 340 292 358M216 392Q250 380 276 400M206 254h16M234 236h18M264 246h18M292 268h16" fill="none" {st(3.5)}/><g fill="{RED}" {st(3.5)}><circle cx="238" cy="330" r="10"/><circle cx="276" cy="336" r="8"/><circle cx="256" cy="370" r="9"/><circle cx="214" cy="282" r="7"/><circle cx="244" cy="268" r="6"/><circle cx="228" cy="414" r="8"/><circle cx="282" cy="414" r="7"/><circle cx="300" cy="312" r="6"/><circle cx="186" cy="340" r="6"/></g>
<g transform="translate(352 268)"><path d="M-30 28L-44 60M-8 32L-12 66M18 24L46 38L38 64M-36-2L-58-12M-34 10L-60 12" fill="none" {st(7)}/><path d="M-42 12C-44-34 36-46 42 2C44 34-10 46-42 12Z" fill="{BR}" {st(6)}/><path d="M-14-26Q0 4-10 34M10-28Q24 0 14 28" fill="none" {st(4)}/><circle cx="-28" cy="0" r="6" fill="{GOLD}" {st(3)}/><g transform="rotate(-28)">{crown(-26,-36,.42)}</g></g>'''
J2={'emblem-d':(emblem_of('SPIRITVS · INTRAT · SPIRITVS · EXIT · SEMEL · NON · REDIT · ',small(cage),(('word',VI),('dust','#c9a86a'),('fright',GOLD),('frog',GR))),1.6),
 'emblem-e':(emblem_of('VENTER · NON · MENTITVR · SED · INTERRVMPIT · ',small(kettle2),(('empty','#cfe3e6'),('eel',GR),('wind','#7f8aa3'),('worry',RED))),1.6),
 'emblem-f':(emblem_of('PORTO · TE · HODIE · CRAS · TV · ME · PORTABIS · ',small(bones2),(('idle',BR),('load',RED),('dance',GOLD),('storm',BLUE))),1.6),
 'emblem-g':(emblem_of('LINGVA · TACET · COLLVM · RVBET · VERITAS · PRVRIT · ',small(hand2),(('wool',PAP),('lie',RED),('flea',BR),('scorch',GOLD))),1.6),
 'emblem-c':(emblem_of('VERMIS · IN · DENTE · DOLOR · IN · CRVMENA · ',tooth,(('worm',GR),('cold','#cfe3e6'),('rage',GOLD),('blood',RED))),1.6),'emblem-b':(emblem_of('OCVLVS · OMNIA · VIDET · SE · IPSVM · NON · VIDET · ',eye,(('smoke','#7f8aa3'),('script',GOLD),('moon',BLUE),('envy',GR))),1.6)}
def torch(x,y,q=0): return f'<g transform="translate({x} {y}) rotate({q})"><path d="M0 90V10" stroke="{INK}" stroke-width="13"/><path d="M0 90V10" stroke="{BR}" stroke-width="5"/><path d="M0 14C-18 12-20-8-10-22C-8-12-4-12-2-16C-6-32 4-42 8-54C16-42 12-32 18-24C24-8 18 12 0 14Z" fill="{RED}" {st(4.5)}/><path d="M1 10C-8 8-8-4-2-12C2-6 4-14 5-20C12-8 10 8 1 10Z" fill="{GOLD}" {st(2.5)}/></g>'
def fork(x,y,q=0): return f'<g transform="translate({x} {y}) rotate({q})"><path d="M0 110V6M-14-26V-6Q-14 6 0 6T14-6V-26M0 6V-30" fill="none" stroke="{INK}" stroke-width="11"/><path d="M0 110V6" stroke="{BR}" stroke-width="4"/><path d="M-14-26V-6Q-14 6 0 6T14-6V-26M0 6V-30" fill="none" stroke="#c9d0dc" stroke-width="4"/></g>'
wall='<path d="M60 236'+''.join('h26v-26h26v26' for _ in range(8))+'V560H60Z"'
stones=''.join(f'<path d="M{x} {y}v26"/>' for r_,y in enumerate(range(262,545,26)) for x in range(80+(r_%2)*28,480,56))
driven=f'''<svg viewBox="0 -44 540 604" style="display:block;width:540px;overflow:visible" stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="bn"><path d="M30 550V210C30 90 140 20 270-16C400 20 510 90 510 210V550Z"/></clipPath></defs>
<path d="M14 556V206C14 78 130 4 270-34C410 4 526 78 526 206V556Z" fill="{RED}" {st(6)}/><g clip-path="url(#bn)"><path d="M0-40H540V560H0Z" fill="{NI}"/><g stroke="{GOLD}" stroke-width="3">{''.join(f'<path d="M{x} {y-6}v12M{x-6} {y}h12"/>' for x,y in ((120,110),(200,60),(330,50),(420,120),(80,180),(270,30)))}</g><path d="M392 60A30 30 0 1 0 392 118A36 36 0 0 1 392 60Z" fill="{GOLD}" {st(4)}/>
{torch(112,150,-8)}{fork(170,140,6)}{torch(228,132,4)}{fork(288,128,-5)}{torch(344,136,-4)}{fork(398,142,8)}{torch(448,152,8)}
{wall} fill="#7f8aa3" {st(6)}/><g fill="none" {st(2.5)} opacity=".8">{''.join(f'<path d="M60 {y}H480"/>' for y in range(262,545,26))}{stones}</g>
<path d="M176 560V396C176 330 230 304 270 288C310 304 364 330 364 396V560Z" fill="{GOLD}" {st(6)}/><path d="M194 560V400C194 344 236 322 270 308C304 322 346 344 346 400V560Z" fill="{BR}" {st(5)}/><path d="M270 308V560M232 330V560M308 330V560M194 420H346M194 500H346" {st(5)}/><circle cx="256" cy="462" r="9" fill="{GOLD}" {st(4)}/><circle cx="284" cy="462" r="9" fill="{GOLD}" {st(4)}/>
<path d="M0 536Q140 520 270 534T540 530V580H0Z" fill="#c98a3a" {st(5)}/></g>
<g transform="translate(-14 196) scale(.545)">{doctor}</g>
<g transform="translate(196 470)"><path d="M-10-40C-46-20-50 40-12 52C30 62 58 34 44-6C38-28 20-38 4-40Z" fill="#a9834f" {st(5)}/><path d="M-14-42Q-2-52 10-42L6-34H-10Z" fill="{RED}" {st(4)}/><path d="M-20 0h26M-8-14v30" {st(3.5)}/></g></svg>'''
J2['banished']=(driven,1.6)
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
J.update({'who-'+k:(person(k),1.6) for k in P}); J.update(J2); J.update({'jar-'+k:(jar(k),2) for k in T})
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
