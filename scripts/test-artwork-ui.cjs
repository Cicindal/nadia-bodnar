const {chromium}=require('playwright');
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));
 if(f===root)f=path.join(root,'index.html');
 if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res);
});
const titles=['Vase bleu et fleurs jaunes','Blue Vase and Yellow Flowers','Синя ваза та жовті квіти'];
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({...(process.env.BROWSER_BINARY?{executablePath:process.env.BROWSER_BINARY}:{}),headless:true,args:['--disable-background-networking']});
 try{
 for(const [i,prefix] of ['','en-','uk-'].entries()){
  const page=await browser.newPage({viewport:{width:i===2?390:1100,height:840},reducedMotion:'reduce'});
  await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(String(e.message)));
  await page.goto(origin+'/'+prefix+'oeuvre-001-vase-bleu-et-fleurs-jaunes.html');
  await page.locator('main h1').waitFor();
  assert.equal(await page.locator('main h1').textContent(),titles[i]);
  assert((await page.title()).startsWith(titles[i]));
  assert((await page.locator('main img').first().getAttribute('alt')).length>8);
  assert.equal(await page.locator('html').getAttribute('lang'),['fr','en','uk'][i]);
  assert.equal(await page.locator('main').getByText(['Vendu','Sold','Продано'][i],{exact:false}).count()>0,true);
  await page.screenshot({path:path.join(process.env.LOCALAPPDATA,'Temp','nadia-title-'+i+'.png')});
  await page.evaluate(()=>location.hash='collection/0');
  await page.locator('.card h3').first().waitFor();
  assert.equal(await page.locator('.card h3').first().textContent(),titles[i]);
  assert.equal(await page.locator('.card a[data-show="0"]').getAttribute('href'),prefix+'oeuvre-001-vase-bleu-et-fleurs-jaunes.html');
  await page.locator('.card a[data-show="0"]').click();
  await page.locator('main h1').waitFor();
  assert.equal(await page.locator('main h1').textContent(),titles[i]);
  const next=(i+1)%3;
  await page.locator('header [data-lang="'+next+'"]').click();
  await page.waitForFunction(t=>document.querySelector('main h1')?.textContent===t,titles[next]);
  assert((await page.title()).startsWith(titles[next]));
  assert.deepEqual(errors,[]);
  console.log('PASS', ['FR','EN','UK'][i], 'direct artwork, gallery titles and stable URLs, return detail, live language change');
  if(i===0){
   await page.evaluate(()=>location.hash='tour/0');
   await page.locator('.tour').waitFor();
   await page.waitForFunction(title=>document.querySelector('.tour')?.innerText.includes(title),titles[next],{timeout:30000});
   assert.deepEqual(errors,[]);
   console.log('PASS EN museum title visible');
   await page.screenshot({path:path.join(process.env.LOCALAPPDATA,'Temp','nadia-title-museum-en.png')});
  }
  await page.close();
 }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
