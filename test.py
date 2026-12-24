from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge');t=b.new_page();t.on('pageerror',lambda e:print(e));t.goto(Path('Lights.html').resolve().as_uri());t.click('#power');
 for m in ['Test','Tree + Snow','Tree','Snow','Candy cane','Stars','Chase','Rainbow','Waves','Text']:
  t.get_by_text(m,exact=True).first.click();assert t.evaluate('()=>{t=8;render();return raw.some(Boolean)}'),m
 Path('docs').mkdir(exist_ok=True)
 t.set_viewport_size({'width':412,'height':900})
 for m,name in [('Tree + Snow','winter'),('Rainbow','rainbow'),('Text','text')]:
  t.evaluate("m=>{choose(m);light.value=95;t=36;render()}",m)
  t.screenshot(path='docs/'+name+'.png',full_page=True)
 t.click('#grid');assert t.evaluate('art.some(Boolean)');print('PASS')