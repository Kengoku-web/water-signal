from browser import *
import sys
out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
with sync_playwright() as w:
 b=launch(w)
 p=b.new_page(viewport={'width':1280,'height':768},device_scale_factor=1.5,locale='en-US')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(6000)
 p.goto(url)
 def shot(name):
  p.wait_for_timeout(540)
  p.screenshot(path=out/(name+'.png'),animations='disabled')
 def click(i):p.locator('#'+i).click()
 def state(s):assert s in p.locator('.result h2').inner_text()
 state('Inside');shot('home')
 click('change');click('n1');state('unclear');assert p.locator('.area').inner_text().count('Жибек-Жолу')==1;shot('dec')
 click('paste');click('unclear');assert p.locator('#raw').input_value().count('Жибек-Жолу')==1;click('run');state('unclear');click('paste');shot('blank');click('fill');shot('paste');click('run');state('Check');shot('zone')
 p.locator('#address').fill('Гоголя 129');shot('search');p.locator('#matches button').first.click()
 state('Inside');shot('match');click('save');shot('saved');click('plan');click('ck0');click('ck1');shot('plan');click('tell');shot('share')
 assert 'Гоголя' not in p.locator('#out').input_value()
 click('x');click('change');shot('list');click('n1');state('unclear');shot('unclear')
 p.reload();state('Inside');click('plan');assert p.locator('#ck1').is_checked();click('x')
 click('paste');p.fill('#raw','<script>window.fail=true</script>');click('run');assert p.locator('#err').inner_text()
 click('fill');p.fill('#raw',p.locator('#raw').input_value().replace('2026','2032'));click('run');click('plan')
 with p.expect_download() as ev:click('cal')
 assert '20321007T030000Z' in ev.value.path().read_text()
 click('x');click('change');click('n1')
 click('ru')
 for width in [320,375,414,768,820,864,1280]:
  p.set_viewport_size({'width':width,'height':840})
  p.wait_for_timeout(220)
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  if width==375:shot('mobile')
 click('en');click('info');click('reset');p.wait_for_timeout(540)
 assert not p.evaluate("localStorage.getItem('ws1home')")
 assert not errors,errors
 print('Browser flows passed at seven widths')
 b.close()
