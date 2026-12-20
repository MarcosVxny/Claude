const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [,, root, url, out, w='1440', full='1']=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:900}});
await p.route('**/*',async r=>{const u=new URL(r.request().url());
 if(u.hostname!=='local.test'){return r.abort();}
 let f=path.join(root,decodeURIComponent(u.pathname));
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
 if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
 const ext=path.extname(f);const ct={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'}[ext]||'application/octet-stream';
 r.fulfill({status:200,contentType:ct,body:fs.readFileSync(f)});});
await p.goto('http://local.test'+url,{waitUntil:'load'});await p.waitForTimeout(2500);
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,250));}scrollTo({top:0,behavior:'instant'})});await p.waitForTimeout(2500);
await p.screenshot({path:out,fullPage:full==='1'});await b.close();})();
