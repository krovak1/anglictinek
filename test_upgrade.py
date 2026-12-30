from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json,sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as old, sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 page=b.new_page()
 def route(r):
  name='assets/'+r.request.url.split('/')[-1]
  if name.endswith('.js'):r.fulfill(body=old.read(name),content_type='application/javascript')
  elif name.endswith('.html'):r.fulfill(body=old.read(name),content_type='text/html')
  else:r.abort()
 page.route('**/*',route)
 page.goto('http://localhost/index.html')
 previous=page.evaluate("""()=>{p.name='Ela';p.done['c0-0']=true;p.grade=6;p.due['10300']={n:3,next:day()+7};record().xp=155;p.accent='en-US';save();return examples}""")
 page.unroute('**/*')
 page.route('**/*',lambda r:r.fulfill(path='assets/'+r.request.url.split('/')[-1]))
 page.reload()
 assert page.evaluate('p.name==="Ela"&&p.done["c0-0"]&&p.accent==="en-US"&&p.grade===6&&xp()===155&&p.due["10300"].n===3')
 assert previous==page.evaluate('examples.slice(0,6500)')
 print('Migration from 0.1.1 OK')
