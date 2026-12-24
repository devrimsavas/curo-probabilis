_e=open('surround.py').read(); exec(_e[:_e.index("from playwright.sync_api")])
random.seed(4)
def planks(base,dark,line):
    g=f'<rect width="1920" height="1080" fill="{base}"/>'
    for i in range(6):
        y=i*180; g+=f'<rect y="{y}" width="1920" height="180" fill="{[base,dark][i%2]}"/>'
        for j in range(9):
            yy=y+12+j*18; d=f'M0 {yy}'
            for x in range(0,1920,160): d+=f'Q{x+80} {yy+random.uniform(-7,7):.0f} {x+160} {yy+random.uniform(-4,4):.0f}'
            g+=f'<path d="{d}" fill="none" stroke="{line}" stroke-width="{random.uniform(1.5,3.5):.1f}" opacity="{random.uniform(.25,.6):.2f}"/>'
        kx=random.randint(200,1700); g+=''.join(f'<ellipse cx="{kx}" cy="{y+90}" rx="{r_*2.2}" ry="{r_}" fill="none" stroke="{line}" stroke-width="2.5" opacity=".6"/>' for r_ in(6,13,21))
        g+=f'<path d="M0 {y}H1920" stroke="#0d0603" stroke-width="7"/>'
    return g
def leather(c,tool):
    g=f'<rect width="1920" height="1080" fill="{c}"/><g fill="none" stroke="{tool}" stroke-width="2.6" opacity=".5">'
    for r_ in range(-1,8):
        for q in range(-1,13):
            x=q*160+(r_%2)*80; y=r_*160+80; g+=f'<path d="M{x} {y-80}L{x+80} {y}L{x} {y+80}L{x-80} {y}Z"/><path d="M{x} {y-22}q8 14 22 22q-14 8-22 22q-8-14-22-22q14-8 22-22Z"/><circle cx="{x}" cy="{y}" r="4"/>'
    return g+'</g>'
def night():
    g='<rect width="1920" height="1080" fill="#111f4d"/><g fill="#e0a100">'
    for _ in range(150):
        x,y,s_=random.randint(0,1920),random.randint(0,1080),random.choice((3,4,5,7,10)); g+=f'<path d="M{x} {y-s_}L{x+s_*.28:.1f} {y-s_*.28:.1f}L{x+s_} {y}L{x+s_*.28:.1f} {y+s_*.28:.1f}L{x} {y+s_}L{x-s_*.28:.1f} {y+s_*.28:.1f}L{x-s_} {y}L{x-s_*.28:.1f} {y-s_*.28:.1f}Z" opacity="{random.uniform(.45,1):.2f}"/>'
    return g+'</g>'
VAR=dict(oak=(planks('#4a2b16','#40240f','#1d0f06'),'#0a0402',.55,'#e0b25a'),leather=(leather('#5e1712','#c98a2a'),'#1a0403',.6,'#e8b44c'),night=(night(),'#050a1e',.55,'#e8b44c'),parchment=('<rect width="1920" height="1080" fill="#d8bb85"/><rect width="1920" height="1080" filter="url(#paper)" opacity=".55"/>','#6b431c',.45,SEP))
from playwright.sync_api import sync_playwright
import io; from PIL import Image
T_='/tmp/t/tables/'; os_=__import__('os'); os_.makedirs(T_,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,(svg,v,o,ink) in VAR.items():
        g=b.new_page(viewport={"width":1920,"height":1080}); open('x.html','w').write(f'{head}<style>body{{display:block!important;width:1920px;height:1080px}}</style><svg style="position:absolute;inset:0;filter:url(#ink)" width=1920 height=1080>{svg}</svg><div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,#0000 40%,{v} 125%);opacity:{o+.35}"></div>')
        g.goto('file:///tmp/t/book/x.html'); g.wait_for_timeout(600); Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(T_+n+'.webp',quality=74,method=6); g.close()
    for tag,col in(('gold','#e0b25a'),):
        for name,html in(('wheel-l',wl),('wheel-r',wr)):
            h=html.replace(f'stroke="{SEP}"',f'stroke="{col}"').replace(f'fill="{SEP}"',f'fill="{col}"')
            c=b.new_context(viewport={"width":1100,"height":1100}); g=c.new_page(); open('x.html','w').write(f'{head}{css}<style>body{{background:none!important;display:block!important;height:auto}}#x{{display:inline-block;padding:6px;filter:url(#ink)}}</style><div id=x>{h}</div>')
            g.goto('file:///tmp/t/book/x.html'); g.wait_for_timeout(600); Image.open(io.BytesIO(g.locator('#x').screenshot(omit_background=True))).save(T_+f'{name}-{tag}.webp',quality=84,method=6); c.close()
    b.close()
