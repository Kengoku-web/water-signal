from playwright.sync_api import sync_playwright
import os,pathlib
def launch(w):
 return w.chromium.launch(executable_path=os.getenv("CHROME") or None,args=['--no-sandbox','--disable-gpu'])
url=(pathlib.Path(__file__).resolve().parents[1]/'index.html').as_uri()
if __name__=='__main__':
 with sync_playwright() as w:
  b=launch(w)
  p=b.new_page(viewport={'width':1366,'height':768},locale='en-US')
  p.on("pageerror",lambda e:print(str(e)))
  p.goto(url);p.wait_for_timeout(850);p.screenshot(path='/tmp/en.png',full_page=True)
  print(p.locator('body').inner_text()[:420])
  p.set_viewport_size({'width':375,'height':812});p.click('#ru');p.wait_for_timeout(700);p.screenshot(path='/tmp/ru.png',full_page=True)
  b.close()
