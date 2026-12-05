# 실전 연습장 미션 판정 점검. 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다. 서버 없이 file:// 로 연다(BASE로 바꿀 수 있음).
import asyncio, sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
import model as m
from playwright.async_api import async_playwright
BASE = os.environ.get("BASE", "file://" + os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/")
async def setv(page, sc, name, v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}", [sc, name, v])
async def done(page, sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))", sc)
# 실루엣 판독대: 다른 넷은 코스튬, 내 사람은 평소 값에서 네 특징만 바꾼다 → 코스튬 값(튀는 곳 하나)을 넣으면 맞는다
SIL = {k: m.SIL_COST[k] for k in m.MODELS}
async def main():
    ok = True
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        page = await b.new_page(); await page.route('**/fonts.g*/**', lambda r: r.abort())
        errs = []; page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(BASE + "practice/index.html#brief"); await page.wait_for_timeout(800)
        r0 = await done(page, 'brief'); print('brief before', r0); ok &= not any(r0)
        for k in m.MODELS:
            await setv(page, 'brief', 'who', k)
            for f, _, _ in m.BRIEF: await setv(page, 'brief', 'f_' + f, True)
            await setv(page, 'brief', 'role', 'assort')
        r = await done(page, 'brief'); print('brief after', r); ok &= all(r)
        await page.click('.tabs button[data-t=sil]')
        r0 = await done(page, 'sil'); print('sil before', r0); ok &= not any(r0)
        for k in m.MODELS:
            await setv(page, 'sil', 'who', k)
            v = SIL[k]
            for n, i in [('top', 1), ('L', 2), ('R', 3), ('hem', 4)]: await setv(page, 'sil', n, v[i])
        r = await done(page, 'sil'); print('sil after', r); ok &= all(r)
        await page.click('.tabs button[data-t=col]')
        r0 = await done(page, 'col'); print('col before', r0); ok &= not any(r0)
        for k in m.MODELS:
            await setv(page, 'col', 'who', k); await setv(page, 'col', 'fix', True); await setv(page, 'col', 'b', 70); await setv(page, 'col', 'a', 25)
        r = await done(page, 'col'); print('col after', r); ok &= all(r)
        await page.click('.tabs button[data-t=turn]')
        r0 = await done(page, 'turn'); print('turn before', r0); ok &= not any(r0)
        for k in m.MODELS:
            await setv(page, 'turn', 'who', k); await setv(page, 'turn', 't', 10)
            for i in range(len(m.HIDDEN[k])): await setv(page, 'turn', f'h{i}', True)
        r = await done(page, 'turn'); print('turn after', r); ok &= all(r)
        print('errors', errs); ok &= not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
