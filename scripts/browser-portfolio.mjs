import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import axe from 'axe-core';
const root=process.cwd(),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep))throw Error('path');res.setHeader('Content-Type',types[extname(p)]||'text/plain');res.end(await readFile(p))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
browser=await chromium.launch();
for(const [width,height] of [[360,800],[800,360],[768,1024],[1080,1920],[1920,1080]]){
const page=await browser.newPage({viewport:{width,height}});
await page.goto('http://127.0.0.1:'+server.address().port+'/index.html#devsecops');
await page.locator('#audit-records > details').first().waitFor();
assert.equal(await page.locator('#audit-records > details').count(),6);
await page.locator('#audit-records > details > summary').first().click();
assert(await page.locator('#audit-records > details').first().evaluate(e=>e.open));
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'audit overflow '+width);
await page.locator('nav a[href="#changelog"]').click();
await page.locator('#change-records > details').first().waitFor();
await page.selectOption('#change-project','nlhe.poker');
assert((await page.locator('#change-records > details').count())>0);
await page.selectOption('#change-category','security');
assert.equal(await page.locator('#change-records > details').count(),0);
await page.selectOption('#change-category','');
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'changelog overflow '+width);
await page.addScriptTag({content:axe.source});
const result=await page.evaluate(async()=>await window.axe.run());
assert.equal(result.violations.length,0,JSON.stringify(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))));
await page.close();console.log('Passed viewport '+width+'x'+height);
}
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
