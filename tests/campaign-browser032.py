"""HTTP browser integration; automated engine traversal, not a human playtest."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import json
R=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(R)))
Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
route=(R/'tests/campaign-route.cjs').read_text().replace('module.exports={answers,solveDeductions,runCampaign};','window.campaignRoute={answers,solveDeductions,runCampaign};')
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(headless=True,args=['--no-sandbox','--enable-unsafe-swiftshader'])
  for mobile in [False,True]:
   ctx=browser.new_context(viewport={'width':393 if mobile else 1440,'height':852 if mobile else 1000},is_mobile=mobile,has_touch=mobile)
   if mobile:
    # Exercise the actual compatibility path even on a WebGL-capable runner.
    ctx.add_init_script("const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){return /^webgl/.test(kind)?null:original.call(this,kind,...args)}")
   page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto(base+'/dist/');page.locator('#start').click()
   assert page.evaluate('__namelessDebug.renderer()')==('canvas-fallback' if mobile else 'webgl2-native')
   if not mobile:
    page.locator('#diagnostics').click()
    assert 'Lectura framebuffer WebGL2: PASS' in page.locator('#diagnosticsText').inner_text()
    page.locator('#diagnostics').click()
   page.add_script_tag(content=route)
   page.evaluate("async()=>{window.testEngine=(await import('/dist/src/engine.js')).NamelessEngine}")
   # Reach day 2 through normal engine moves, then solve the actual DOM panel.
   page.evaluate("""()=>{try{campaignRoute.runCampaign(testEngine,__namelessDebug.game,'free',(g,stage)=>{if(g.puzzleView())throw Error('pause')})}catch(e){if(e.message!=='pause')throw e}}""")
   page.locator('#interact').click();assert page.locator('#puzzlePanel').is_visible()
   page.locator('#puzzleOptions button').nth(2).click();assert '1/2' in page.locator('#puzzleTitle').inner_text()
   page.locator('#puzzleOptions button').nth(0).click();assert '2/2' in page.locator('#puzzleTitle').inner_text()
   # Persist a partial deduction through a genuine HTTP reload.
   page.locator('#save').click();page.reload();page.locator('#continue').click()
   assert '2/2' in page.locator('#puzzleTitle').inner_text()
   page.locator('#puzzleOptions button').nth(1).click();assert not page.locator('#puzzlePanel').is_visible()
   assert page.evaluate('__namelessDebug.state().d2Reflection')
   # Export/import through real input and download controls.
   with page.expect_download() as dl: page.locator('#exportSave').click()
   payload=json.loads(Path(dl.value.path()).read_text());assert payload['d2Reflection']
   before=page.evaluate('JSON.stringify(__namelessDebug.state())')
   page.locator('#importFile').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{"flags":null}'})
   assert page.evaluate('__namelessDebug.state().d2Reflection')
   page.locator('#importFile').set_input_files({'name':'save.json','mimeType':'application/json','buffer':json.dumps(payload).encode()})
   page.wait_for_function('__namelessDebug.state().d2Reflection')
   # Full runs on fresh engine state, rendering every objective and restoring checkpoints.
   page.add_script_tag(content=route)
   page.evaluate("async()=>{window.testEngine=(await import('/dist/src/engine.js')).NamelessEngine}")
   for choice in ['keep','free','replace']:
    result=page.evaluate("""choice=>{const d=__namelessDebug;d.game.reset();campaignRoute.runCampaign(testEngine,d.game,choice,(g)=>{d.render();if(!g.load(JSON.parse(JSON.stringify(g.state()))))throw Error('reload')});d.save();d.autoWrite(true);return d.state().endingId}""",choice)
    assert result==choice
   # Leaving an active session legitimately updates savedAt on pagehide.
   page.reload()
   auto=page.evaluate("localStorage.getItem('nameless404_autosave_v014')")
   assert json.loads(auto)['state']['endingId']=='replace'
   # Only the second reload leaves an untouched intro, so every byte must survive.
   page.reload();assert page.evaluate("localStorage.getItem('nameless404_autosave_v014')")==auto
   page.locator('#continue').click();assert page.evaluate('__namelessDebug.state().endingId')=='replace'
   # Corruption of the newer slot must not hide a valid historical copy.
   page.evaluate("""()=>{localStorage.clear();localStorage.setItem('nameless404_save_v08',JSON.stringify(__namelessDebug.state()));localStorage.setItem('nameless404_save_v09','{bad');localStorage.setItem('nameless404_autosave_v014','{bad')}""")
   page.locator('#load').click();assert page.evaluate('__namelessDebug.state().endingId')=='replace'
   assert page.evaluate("JSON.parse(localStorage.getItem('nameless404_save_v09')).endingId")=='replace'
   # Newer malformed autosave falls back to the independent valid manual slot.
   page.reload()
   page.evaluate("localStorage.setItem('nameless404_autosave_v014',JSON.stringify({savedAt:Date.now()+60000,state:{flags:null}}))")
   page.locator('#continue').click();assert page.evaluate('__namelessDebug.state().endingId')=='replace'
   # Continue without any save starts a session with autosave enabled.
   page.reload();page.evaluate('localStorage.clear()');page.locator('#continue').click()
   page.locator('#swap').click()
   page.wait_for_function("JSON.parse(localStorage.getItem('nameless404_autosave_v014')||'null')?.state.mode==='rpg'")
   assert not errors,errors
   print('PASS HTTP', 'mobile' if mobile else 'desktop','all endings, deduction UI, partial reload, export/import, intro autosave; renderer',page.evaluate('__namelessDebug.renderer()'))
   ctx.close()
  # Branch-based Pages serves the repository root: it must boot compiled JS too.
  page=browser.new_page();root_errors=[];page.on('pageerror',lambda e:root_errors.append(str(e)))
  page.goto(base+'/');page.locator('#start').click();page.locator('#swap').click()
  assert page.evaluate('__namelessDebug.state().mode')=='rpg'
  assert not root_errors,root_errors
  print('PASS repository root entry: compiled JavaScript, start and world swap')
  page.close()
  # Vite artifact compiles and boots its separate Three renderer, or exposes fallback honestly.
  page=browser.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(base+'/dist-vite/');page.locator('#start').click();page.locator('#diagnostics').click()
  assert page.evaluate('__namelessDebug.renderer()')=='threejs-webgl2'
  assert 'Lectura framebuffer WebGL2: PASS' in page.locator('#diagnosticsText').inner_text()
  print('VITE renderer:',page.evaluate('__namelessDebug.renderer()'))
  print(page.locator('#diagnosticsText').inner_text())
  assert not errs,errs
  browser.close()
finally: server.shutdown()
