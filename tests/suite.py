#!/usr/bin/env python3
"""OR regression suite. usage: python3 suite.py <index.html path or URL> <out.json> [shots_dir]"""
import json, sys, time, os, traceback
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'file:///home/claude/or/index.html'
if not URL.startswith(('file:', 'http')): URL = 'file://' + os.path.abspath(URL)
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/or_result.json'
SHOTS = sys.argv[3] if len(sys.argv) > 3 else '/tmp/or_shots'
os.makedirs(SHOTS, exist_ok=True)
REAL = open(os.path.join(os.path.dirname(__file__), 'realsave.json')).read()
DAY = "{const o=Date.now;const off=-(((o()/1000)%600)*1000)+60000;Date.now=()=>o()+off}"
R = {}

def case(cid):
    def deco(fn):
        def run(b):
            errs = []
            t0 = time.time()
            try:
                note = fn(b, errs)
                ok = not errs and note is not False
                R[cid] = {'ok': ok, 'note': note if isinstance(note, (str, int, float, dict, list)) else '', 'errors': errs[:5], 'sec': round(time.time() - t0, 1)}
            except Exception as e:
                R[cid] = {'ok': False, 'note': 'EXC ' + str(e)[:300], 'errors': errs[:5], 'sec': round(time.time() - t0, 1)}
            while OPEN:
                try: OPEN.pop().close()
                except Exception: pass
            print(cid, 'PASS' if R[cid]['ok'] else 'FAIL', R[cid]['note'] if not R[cid]['ok'] else '', R[cid]['errors'][:2], flush=True)
        run.cid = cid
        CASES.append(run)
        return run
    return deco
CASES = []
OPEN = []

def page(b, errs, save=None, vw=(390, 844), day=True):
    ctx = b.new_context(viewport={'width': vw[0], 'height': vw[1]}, device_scale_factor=2)
    scr = DAY if day else ''
    if save:
        scr += ";if(!sessionStorage.getItem('_s')){localStorage.setItem('or_save_v1'," + json.dumps(save) + ");sessionStorage.setItem('_s','1')}"
    if scr: ctx.add_init_script(scr)
    OPEN.append(ctx)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append('PE:' + str(e)[:200]))
    pg.on('console', lambda m: m.type == 'error' and errs.append('CE:' + m.text[:200]))
    pg.goto(URL); pg.wait_for_timeout(2200)
    return pg

def start(pg, name='Kak'):
    pg.locator('input').first.fill(name)
    pg.get_by_text('เริ่มผจญภัย', exact=True).last.click()
    pg.wait_for_timeout(1600)

def ev(pg, js): return pg.evaluate(js)
def redbox(pg): return ev(pg, "(window.__errs||[]).length")
def shot(pg, name, clip=None): pg.screenshot(path=f'{SHOTS}/{name}.png', clip=clip)

# ---------------- A ----------------
@case('A1')
def a1(b, e):
    pg = page(b, e); n = pg.locator('input').count(); shot(pg, 'A1'); return n > 0 or False

@case('A2')
def a2(b, e):
    pg = page(b, e); start(pg); shot(pg, 'A2')
    return ev(pg, "__T.P.blv===1&&__T.P.name==='Kak'") or False

@case('A3')
def a3(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2500); shot(pg, 'A3')
    r = ev(pg, "({map:__T.P.map,lv:__T.P.blv,eq:Object.values(__T.P.eq).filter(Boolean).length,mnt:__T.P.mnt,red:(window.__errs||[]).length})")
    return r if (r['map'] == 17 and r['lv'] == 104 and r['eq'] == 7 and r['mnt'] == 'wolf' and r['red'] == 0) else False

@case('A4')
def a4(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2000)
    s1 = ev(pg, "JSON.stringify([__T.P.map,__T.P.blv,Object.values(__T.P.eq).filter(Boolean).map(x=>x.id).sort(),__T.P.stall.length])")
    for _ in range(2): pg.reload(); pg.wait_for_timeout(3500)
    s2 = ev(pg, "JSON.stringify([__T.P.map,__T.P.blv,Object.values(__T.P.eq).filter(Boolean).map(x=>x.id).sort(),__T.P.stall.length])")
    return (s1 == s2 and redbox(pg) == 0) and s2 or False

@case('A5')
def a5(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2500)
    r = ev(pg, "({limbo:(__T.P.limbo||[]).map(q=>q.e.id),stall:__T.P.stall.map(s=>s.e.id),unk:__T.P.stall.filter(s=>!__T.IT[s.e.id]).length})")
    return r if (r['unk'] == 0 and not r['limbo']) else False

@case('A6')
def a6(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2000)
    code = ev(pg, "btoa(unescape(encodeURIComponent(JSON.stringify(__T.P))))")
    ev(pg, "__T.act('win','sys')"); pg.wait_for_timeout(400)
    if pg.locator('#imp').count() == 0: return 'no #imp field'
    pg.locator('#imp').fill(code); ev(pg, "__T.act('imp')"); pg.wait_for_timeout(1500)
    return ev(pg, "__T.P.name==='Kak'&&__T.P.blv===104") or False

# ---------------- B ----------------
@case('B1')
def b1(b, e):
    pg = page(b, e); start(pg)
    dirs = []
    for dx, dy in [(120, 0), (-120, 0), (0, 120), (0, -120)]:
        ev(pg, f"__T.RT.mv={{x:__T.P.x+{dx},y:__T.P.y+{dy}}}"); pg.wait_for_timeout(500)
        dirs.append(ev(pg, "(__T.RT._nx||{}).dir"))
    shot(pg, 'B1'); return dirs if len(set(dirs)) >= 3 else False

@case('B2')
def b2(b, e):
    pg = page(b, e); start(pg); out = []
    for r in (7, 9, 10):
        ev(pg, f"__T.P.eq.w.r={r};__T.RT.gl=null"); pg.wait_for_timeout(500)
        shot(pg, f'B2_{r}', {'x': 110, 'y': 250, 'width': 170, 'height': 200}); out.append(r)
    return out

@case('B3')
def b3(b, e):
    pg = page(b, e); start(pg); out = []
    for k in ev(pg, "Object.keys(__T.MOUNTS)"):
        ev(pg, f"__T.P.mnt='{k}';__T.loadMon(__T.MOUNTS['{k}'].m)"); pg.wait_for_timeout(300)
        for j, (dx, dy) in enumerate([(3, 0), (-3, 0), (0, 3), (0, -3)]):
            ev(pg, f"__T.P.x+={dx};__T.P.y+={dy}"); pg.wait_for_timeout(120)
            shot(pg, f'B3_{k}_{j}', {'x': 110, 'y': 250, 'width': 170, 'height': 180})
        out.append(k)
    return out

def preview_pixels(pg):
    return ev(pg, """(()=>{const c=document.getElementById('eqpv');if(!c)return -1;const d=c.getContext('2d').getImageData(c.width*.3,c.height*.25,c.width*.4,c.height*.5).data;let n=0;for(let i=0;i<d.length;i+=4){const v=d[i]+d[i+1]+d[i+2];if(d[i+3]>200&&v>150)n++}return n})()""")

@case('B4')
def b4(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.act('win','inv')"); pg.wait_for_timeout(800); a = preview_pixels(pg)
    ev(pg, "__T.hideWin();__T.P.mnt='wolf';__T.loadMon(__T.MOUNTS.wolf.m)"); pg.wait_for_timeout(600)
    ev(pg, "__T.act('win','inv')"); pg.wait_for_timeout(800); c = preview_pixels(pg); shot(pg, 'B4')
    return {'walk': a, 'ride': c} if (a > 300 and c > 300) else False

@case('B5')
def b5(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.blv=125;__T.P.pkOn=1;__T.enterMap(17,700,700)"); pg.wait_for_timeout(1500)
    ev(pg, "{const m=__T.pkSpawn('red',{tier:'god',job:'wizard',n:'TestPK',lv:130});m.x=__T.P.x+80;m.y=__T.P.y-60}"); pg.wait_for_timeout(800)
    shot(pg, 'B5'); return ev(pg, "__T.RT.bots.length")

@case('B6')
def b6(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.blv=150"); res = {}
    n = ev(pg, "__T.MAPS.length")
    for i in range(n):
        ev(pg, f"__T.enterMap({i},700,700)"); pg.wait_for_timeout(700)
        res[i] = ev(pg, "({n:__T.MAPS[__T.P.map].n,map:__T.P.map,mobs:__T.RT.mobs.length})")
        shot(pg, f'B6_{i}', {'x': 0, 'y': 0, 'width': 390, 'height': 500})
    bad = [k for k, v in res.items() if v['map'] != k]
    return {'maps': n, 'bad': bad} if not bad else False

# ---------------- C ----------------
@case('C1')
def c1(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.act('win','skin')")
    for t in ('gacha', 'quest', 'ward'): ev(pg, f"__T.act('nxf','tab:{t}')"); pg.wait_for_timeout(250)
    shot(pg, 'C1'); return True

@case('C2')
def c2(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.act('win','skin');__T.P.fgt=20;__T.P.z=1e7")
    f0 = ev(pg, "[__T.P.fgt,Object.keys(__T.P.fu).length,__T.P.fsh,__T.P.z]")
    ev(pg, "__T.act('nxf','pull:1');__T.act('nxf','pull:10');__T.act('nxf','zpull')"); pg.wait_for_timeout(300)
    f1 = ev(pg, "[__T.P.fgt,Object.keys(__T.P.fu).length,__T.P.fsh,__T.P.z]")
    ok = f1[0] == f0[0] - 11 and (f1[1] - f0[1]) + (f1[2] - f0[2]) > 0 and f1[3] < f0[3]
    return {'before': f0, 'after': f1} if ok else False

@case('C3')
def c3(b, e):
    pg = page(b, e); start(pg)
    k = ev(pg, "(()=>{__T.act('win','skin');__T.P.fsh=1000;const s=__NX.SKINS.find(s=>s.t===2&&!__T.P.fu[s.k]&&(!s.j||true));return s.k})()")
    ev(pg, f"__T.act('nxf','w:{k}');__T.act('nxf','w:{k}')")
    return ev(pg, f"!!__T.P.fu['{k}']&&__T.P.fsh===970") or False

@case('C4')
def c4(b, e):
    pg = page(b, e); start(pg)
    k = ev(pg, "(()=>{__T.act('win','skin');const s=__NX.SKINS.find(s=>s.cat==='set'&&s.t===1)||__NX.SKINS.find(s=>s.cat==='set');__T.P.fu[s.k]=1;__T.act('nxf','w:'+s.k);__T.save();return s.k})()")
    pg.reload(); pg.wait_for_timeout(3000)
    return ev(pg, f"__T.P.fash.set==='{k}'") or False

@case('C5')
def c5(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.act('win','skin')")
    z = [ev(pg, "__T.P.zm||1")]
    for _ in range(4): ev(pg, "__T.act('nxf','zm')"); z.append(ev(pg, "__T.P.zm||1"))
    return z if z == [1, 1.3, 1.6, 2, 1] else False

# ---------------- D ----------------
@case('D1')
def d1(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.enterMap(1,700,700)"); pg.wait_for_timeout(1200)
    r = ev(pg, "(()=>{const m=__T.RT.mobs.find(m=>!m.dead&&!m.d.boss);const id=m.d.id,k0=__T.P.kc[id]||0,x0=__T.P.bx;__T.hurt(m,m.hp+5);return{dead:m.dead,kc:(__T.P.kc[id]||0)-k0,ex:__T.P.bx-x0}})()")
    return r if (r['dead'] and r['kc'] == 1 and r['ex'] > 0) else False

@case('D2')
def d2(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.P.blv=125;__T.enterMap(19,700,1300);const X=__T.P.x,Y=__T.P.y-260;let n=0;for(const m of __T.RT.mobs){if(!m.d.boss&&n<6){m.x=m.hx=X+R(-90,90);m.y=m.hy=Y+R(-60,60);m.agg=0;n++}}for(const b of __T.RT.bots)if(b.mode==='fight'){b.x=X+R(-140,140);b.y=Y+R(-90,90);b.tg=null}") if False else None
    ev(pg, "__T.P.blv=125;__T.enterMap(19,700,1300)"); pg.wait_for_timeout(800)
    ev(pg, "(()=>{const X=__T.P.x,Y=__T.P.y-260;let n=0;for(const m of __T.RT.mobs){if(!m.d.boss&&n<6){m.x=m.hx=X+(Math.random()*180-90);m.y=m.hy=Y+(Math.random()*120-60);m.agg=0;n++}}for(const b of __T.RT.bots)if(b.mode==='fight'){b.x=X+(Math.random()*280-140);b.y=Y+(Math.random()*180-90);b.tg=null}})()")
    h0 = ev(pg, "__T.RT.mobs.reduce((a,m)=>a+(m.dead?0:m.hp),0)")
    pg.wait_for_timeout(6000); shot(pg, 'D2')
    h1 = ev(pg, "__T.RT.mobs.reduce((a,m)=>a+(m.dead?0:m.hp),0)")
    return {'hp0': round(h0), 'hp1': round(h1)} if h1 < h0 else False

@case('D3')
def d3(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.P.blv=125;__T.enterMap(17,700,1300)"); pg.wait_for_timeout(800)
    ev(pg, "(()=>{const m=__T.newMob(__T.MAPS[17].mvp);__T.RT.mobs.push(m);m.x=m.hx=__T.P.x+150;m.y=m.hy=__T.P.y-150;m.hp=Math.round(m.mhp*.02);for(const b of __T.RT.bots)if(b.mode==='fight'&&b.skin){b.x=__T.P.x+(Math.random()*400-200);b.y=__T.P.y-Math.random()*200}})()")
    for _ in range(45):
        pg.wait_for_timeout(1000)
        if ev(pg, "!__T.RT.mobs.some(m=>m.d.boss&&!m.dead)"): break
    r = ev(pg, "({dead:!__T.RT.mobs.some(m=>m.d.boss&&!m.dead),t:Math.round(((__T.P.mvp[17]||0)-Date.now())/60000)})")
    return r if (r['dead'] and 8 <= r['t'] <= 10) else False

@case('D4')
def d4(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.P.blv=125;__T.P.pkOn=1;__T.enterMap(17,700,700);for(const b of __T.RT.bots)if(b.mode==='fight'){b.x=__T.P.x+(Math.random()*500-250);b.y=__T.P.y+(Math.random()*500-250)}")
    for _ in range(40):
        pg.wait_for_timeout(1000)
        if ev(pg, "__T.RT.mobs.some(m=>m.pkk&&!m.dead)"): return True
    return False

@case('D5')
def d5(b, e):
    pg = page(b, e); start(pg)
    r = ev(pg, "(()=>{__T.RT.pdA=20000;const b=__T.RT.bots[0];const g=[];for(let i=0;i<40;i++)g.push(__T.botPow(Object.assign({},b,{tier:'god'})));return[Math.min(...g),Math.max(...g)]})()")
    return r if (r[0] >= 20000 * 1.09 and r[1] <= 20000 * 1.46) else False


@case('D6')
def d6(b, e):
    pg = page(b, e); start(pg)
    r = ev(pg, "(()=>{const P=__T.P;P.pkOn=1;P.pDps=10000;__T.enterMap(17,700,700);const m=__T.pkSpawn('red',{tier:'god'});return{hp:m.mhp,atk:m.atk,spd:m.d.spd,lv:m.lv,pl:__T.PL()}})()")
    return r if (r['hp'] >= 10000*25 and r['spd'] >= 130 and r['lv'] <= r['pl']+3) else False

# ---------------- E ----------------
@case('D7')
def d7(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.P.blv=110;__T.P.pkOn=1;__T.P.pDps=10000;__T.enterMap(17,700,700)"); pg.wait_for_timeout(2000)
    r = ev(pg, """(()=>{const T=__T,P=T.P;const id=Object.keys(T.MB).find(k=>T.MB[k].boss);const B=T.newMob(id);B.x=P.x+100;B.y=P.y;T.RT.mobs.push(B);
      const rnd=Math.random;let n=0;Math.random=()=>n++?rnd():0;try{T.hurt(B,1)}finally{Math.random=rnd}const r=B.rival;return r?{t:r.tier,hp:r.mhp,lv:r.lv,pl:T.PL()}:null})()""")
    if not r or r['t'] != 'legend' or r['hp'] < 10000*60: return False
    pg.wait_for_timeout(3000)
    return r if ev(pg, "!!document.querySelector('canvas')") and not e else False

@case('E1')
def e1(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2500)
    keys = ev(pg, "Object.keys(__T.WIN)"); bad = []
    for k in keys:
        if k in ('vend',): continue
        n0 = len(e)
        try:
            ev(pg, f"__T.act('win','{k}')"); pg.wait_for_timeout(120); ev(pg, "__T.hideWin()")
        except Exception as x: bad.append(k + ':' + str(x)[:80])
        if len(e) > n0: bad.append(k)
    return {'opened': len(keys), 'bad': bad} if not bad else {'bad': bad, 'ok': False} and False

@case('E2')
def e2(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.z=100000")
    z0 = ev(pg, "__T.P.z"); ev(pg, "__T.act('buy','ypot,5')"); z1 = ev(pg, "__T.P.z")
    ev(pg, "__T.act('win','shop')"); pg.get_by_text('ขาย', exact=True).first.click(); pg.wait_for_timeout(300)
    rows = pg.locator('#win [data-a="sell"]').count()
    eqd = ev(pg, "__T.P.inv.filter(e=>Object.values(__T.P.eq).includes(e)).length")
    cand = ev(pg, "__T.P.inv.filter(e=>__T.IT[e.id].t!=='use'&&!Object.values(__T.P.eq).includes(e)).length")
    return {'z': [z0, z1], 'rows': rows, 'cand': cand, 'eqd': eqd} if (z1 < z0 and rows == cand) else False

@case('E3')
def e3(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2500)
    before = ev(pg, "Object.values(__T.P.eq).filter(Boolean).map(x=>x.id).sort().join()")
    ev(pg, "__T.act('win','inv');__T.act('sellwk');__T.act('sellwk');__T.act('sellnu');__T.act('sellnu')")
    after = ev(pg, "Object.values(__T.P.eq).filter(Boolean).map(x=>x.id).sort().join()")
    return True if before == after else False

@case('E4')
def e4(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.z=1e8;__T.act('win','mkt')"); pg.wait_for_timeout(400)
    n0 = ev(pg, "__T.P.inv.reduce((a,x)=>a+(x.q||1),0)"); z0 = ev(pg, "__T.P.z")
    pg.locator('[data-a="mkbuy"]').first.click(); pg.wait_for_timeout(300)
    n1 = ev(pg, "__T.P.inv.reduce((a,x)=>a+(x.q||1),0)"); z1 = ev(pg, "__T.P.z")
    for f in ('eq', 'card', 'use', 'etc', 'all'): pg.locator(f'[data-a="mkf"][data-v="{f}"]').click(); pg.wait_for_timeout(100)
    return {'items': [n0, n1], 'z': [z0, z1]} if (n1 > n0 and z1 < z0) else False

@case('E5')
def e5(b, e):
    pg = page(b, e, REAL); pg.wait_for_timeout(2500)
    ev(pg, "__T.act('win','stall')"); pg.wait_for_timeout(200)
    ev(pg, "__T.act('stlall','1')"); a = ev(pg, "__T.P.stall.length")
    ev(pg, "__T.act('stlauto','1')"); r = ev(pg, "({n:__T.P.stall.length,eq:__T.P.stall.filter(s=>Object.values(__T.P.eq).includes(s.e)).length})")
    return {'afterAll': a, **r} if (a == 0 and r['n'] > 0 and r['eq'] == 0) else False

@case('E6')
def e6(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.P.blv=104;__T.P.pkOn=1;__T.enterMap(17,700,700);for(let i=0;i<4;i++)__T.pkSpawn('duel',{lv:104});__T.P.z=1e8")
    bad = 0
    for _ in range(15):
        ev(pg, "__T.act('qnew')"); bad += ev(pg, "__T.P.q.filter(q=>String(q.m).startsWith('pk_')).length")
    ev(pg, "__T.P.q[0]={m:'pk_999',n:5,h:0,e:1,z:1};__T.act('win','q')"); pg.wait_for_timeout(300)
    fixed = ev(pg, "!__T.P.q.some(q=>String(q.m).startsWith('pk_'))")
    return True if (bad == 0 and fixed) else False

@case('E7')
def e7(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.z=1e7;for(let i=0;i<5;i++){}")
    ev(pg, "(()=>{const P=__T.P;const o=P.inv.find(x=>x.id==='ore');if(o)o.q=50;else P.inv.push({id:'ore',q:50})})()")
    ev(pg, "__T.act('win','ref')"); pg.wait_for_timeout(300)
    btn = pg.locator('#win [data-a="ref"]')
    if btn.count() == 0: return 'no refine target'
    r0 = ev(pg, "__T.P.eq.w.r||0"); o0 = ev(pg, "__T.P.inv.find(x=>x.id==='ore').q")
    btn.first.click(); pg.wait_for_timeout(1500)
    r1 = ev(pg, "__T.P.eq.w.r||0"); o1 = ev(pg, "(__T.P.inv.find(x=>x.id==='ore')||{q:0}).q")
    return {'r': [r0, r1], 'ore': [o0, o1]} if o1 == o0 - 1 else False


@case('E8')
def e8(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.z=1e9;__T.P.blv=99")
    k = ev(pg, "Object.keys(__T.MOUNTS).find(k=>!(__T.P.mounts||[]).includes(k))")
    ev(pg, "__T.act('win','mount')"); pg.wait_for_timeout(300)
    ev(pg, f"__T.P.kc[__T.MOUNTS['{k}'].m]=99999;(__T.MOUNTS['{k}'].fish)&&__T.P.inv.push({{id:__T.MOUNTS['{k}'].fish,q:5}})")
    z0 = ev(pg, "__T.P.z"); ev(pg, f"__T.act('mbuy','{k}')"); pg.wait_for_timeout(300)
    r = ev(pg, f"({{own:(__T.P.mounts||[]).includes('{k}'),z:__T.P.z}})")
    return {'k': k, 'z0': z0, **r} if (r['own'] and r['z'] < z0) else False


@case('E9')
def e9(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "__T.act('ocape')"); pg.wait_for_timeout(300)
    h = ev(pg, "document.body.innerHTML")
    has = ('data-a="jcape"' in h) and ('data-a="showgear"' in h)
    s0 = ev(pg, "!!(__T.P.wear&&__T.P.wear.showGear)")
    ev(pg, "__T.act('showgear')"); s1 = ev(pg, "!!(__T.P.wear&&__T.P.wear.showGear)")
    sk = ev(pg, "(()=>{__T.act('win','skin');return document.body.innerHTML.includes('nxf')})()")
    return {'cape_ui': has, 'toggle': [s0, s1], 'fashion': sk} if (has and s0 != s1 and sk) else False

# ---------------- F ----------------
@case('F2')
def f2(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.blv=90;__T.enterMap(17,700,1300)")
    return ev(pg, "__T.P.map!==17") or False

@case('F3')
def f3(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.blv=150"); out = {}
    for i in range(17, 22):
        ev(pg, f"__T.enterMap({i},700,1300)"); pg.wait_for_timeout(900)
        out[i] = ev(pg, "({map:__T.P.map,mobs:__T.RT.mobs.filter(m=>m.d.nx).length,mvp:__T.MAPS[__T.P.map].mvp})")
    return out if all(v['map'] == k and v['mobs'] > 0 for k, v in out.items()) else False

@case('F4')
def f4(b, e):
    pg = page(b, e); start(pg)
    r = ev(pg, "(()=>{const P=__T.P;P.blv=99;P.bx=0;P.rn=13;const rn=P.rn;gain0=1;return 1})()") if False else None
    r = ev(pg, "(()=>{const P=__T.P;P.blv=99;P.bx=0;P.rn=13;__T.act&&0;return 1})()")
    ev(pg, "(()=>{const P=__T.P;for(let i=0;i<3;i++){const m=__T.newMob(__T.MAPS[17].mobs[0][0]);m.exp=5e7;__T.RT.mobs.push(m);__T.kill(m)}})()")
    r = ev(pg, "({lv:__T.P.blv,rn:__T.P.rn})")
    return r if (r['lv'] >= 100 and r['rn'] == 13) else False

# ---------------- G ----------------
@case('G1')
def g1(b, e):
    pg = page(b, e); start(pg)
    js = "new Promise(r=>{let n=0;const t0=performance.now();function f(){n++;if(performance.now()-t0<4000)requestAnimationFrame(f);else r(n/4)}requestAnimationFrame(f)})"
    town = ev(pg, js); ev(pg, "__T.P.blv=125;__T.enterMap(17,700,700)"); pg.wait_for_timeout(1000); field = ev(pg, js)
    return {'town': round(town, 1), 'field': round(field, 1)}

@case('G2')
def g2(b, e):
    ctx = b.new_context(viewport={'width': 390, 'height': 844}); OPEN.append(ctx); pg = ctx.new_page()
    t0 = time.time(); pg.goto(URL); pg.wait_for_function("window.__T&&window.__NX", timeout=30000)
    return {'load_s': round(time.time() - t0, 2)}

@case('G3')
def g3(b, e):
    pg = page(b, e); start(pg); ev(pg, "__T.P.blv=150")
    bad = []
    for i in range(ev(pg, "__T.MAPS.length")):
        r = ev(pg, f"""(()=>{{const T=__T,M=T.MAPS[{i}];if(!M.portals||!M.portals.length)return null;T.enterMap({i},M.sz/2,M.sz/2);const P=T.P,RT=T.RT,g=RT.gnd,st=20,N=Math.ceil(M.sz/st);
      const blk=(x,y)=>{{if(g){{const px=M.sz/g.N,t=g.T[Math.min(g.N-1,Math.max(0,y/px|0))*g.N+Math.min(g.N-1,Math.max(0,x/px|0))];if(t>=2)return true}}for(const r of RT.solid)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return true;return false}};
      const sx=Math.round(P.x/st),sy=Math.round(P.y/st),seen=new Uint8Array(N*N),q=[[sx,sy]];seen[sy*N+sx]=1;
      while(q.length){{const[x,y]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){{const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=N||Y>=N||seen[Y*N+X])continue;if(blk(X*st,Y*st))continue;seen[Y*N+X]=1;q.push([X,Y])}}}}
      return M.portals.map(pt=>{{const X=Math.round(Math.min(M.sz-25,Math.max(25,pt.x))/st),Y=Math.round(Math.min(M.sz-25,Math.max(25,pt.y))/st);let ok=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){{const a=Y+dy,c=X+dx;if(a>=0&&c>=0&&a<N&&c<N&&seen[a*N+c])ok=1}}return{{to:pt.to,ok}}}}).concat([{{n:M.n}}])}})()""")
        if r and any(not x['ok'] for x in r[:-1]): bad.append(r[-1]['n'])
    if bad: print('G3 unreachable:', bad)
    return {'maps_ok': True} if not bad else False

@case('E10')
def e10(b, e):
    pg = page(b, e); start(pg)
    ev(pg, "(()=>{const P=__T.P,c=Object.keys(__T.IT).find(k=>__T.IT[k].t==='card');P.z=200000;P.eq.w.c=[c];window._c=c})()")
    ev(pg, "__T.act('win','inv')"); pg.wait_for_timeout(300); pg.click('#win [data-a=eslot][data-v=w]'); pg.wait_for_timeout(300)
    pg.click('#win [data-a=unc]'); pg.wait_for_timeout(200)
    r = ev(pg, "({c:__T.P.eq.w.c.length,inv:(__T.P.inv.find(x=>x.id===_c)||{q:0}).q,z:__T.P.z})")
    return r if (r['c'] == 0 and r['inv'] >= 1 and r['z'] == 150000) else False

if __name__ == '__main__':
    only = os.environ.get('ONLY')
    with sync_playwright() as p:
        b = p.chromium.launch()
        for c in CASES:
            if only and c.cid not in only.split(','): continue
            c(b)
        b.close()
    json.dump(R, open(OUT, 'w'), ensure_ascii=False, indent=1)
    ok = sum(1 for v in R.values() if v['ok']); print(f'\n{ok}/{len(R)} passed -> {OUT}')
