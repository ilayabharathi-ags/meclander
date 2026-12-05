import {writeFileSync,mkdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
const out=process.env.AUDIT_OUTPUT || '/tmp/mec-typography-audit-final';mkdirSync(out,{recursive:true});
const chrome=spawn(process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--no-first-run','--no-default-browser-check','--autoplay-policy=no-user-gesture-required','--user-data-dir=/tmp/mec-type-browser','--remote-debugging-port=9451','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try {
let target;for(let i=0;i<60;i++){try{target=(await(await fetch('http://127.0.0.1:9451/json/list')).json())[0];break}catch{await sleep(200)}}
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id)}};
const c=(method,params={})=>new Promise((r,j)=>{const timer=setTimeout(()=>j(Error(method+' timed out')),20000);pending.set(++id,m=>{clearTimeout(timer);r(m.result)});ws.send(JSON.stringify({id,method,params}))});
const evaluate=async(expression)=> (await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true}))?.result?.value;
await c('Page.enable');
await c('Page.addScriptToEvaluateOnNewDocument',{source:`window.__mecCLS=0;new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__mecCLS+=entry.value}).observe({type:'layout-shift',buffered:true});`});
const routes=['home','dummy-home','about','startup','campus-life','placements','study-abroad','contact-us','programs','programs/be-computer-science-engineering','programs/be-computer-science-business-systems-csbs','programs/be-computer-science-engineering-aiml','programs/be-computer-science-engineering-cyber-security','programs/btech-artificial-intelligence-data-science-aids','programs/btech-information-technology-it'];
const records=[];
for(const route of routes){
 await c('Page.navigate',{url:(process.env.AUDIT_BASE_URL || 'http://127.0.0.1:3000/dummy')+'/'+route});await sleep(900);
 await evaluate('document.fonts.ready.then(()=>true)');
 for(const width of [1920,1440,1280,1024,768,430,390,375,320]){
 await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});await sleep(100);
 const data=await evaluate(`(()=>{
 const root=document.querySelector('main');if(!root)return {error:document.title};
 const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[aria-hidden="true"],.sr-only,.mrf-sr')&&e.getBoundingClientRect().width>2;
 const items=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,button,a,input,label,select,figcaption')].filter(visible);
 const fonts=[...new Set(items.map(e=>getComputedStyle(e).fontFamily))];
 const headings=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>({tag:e.tagName,text:e.textContent.trim().slice(0,55),size:getComputedStyle(e).fontSize,weight:getComputedStyle(e).fontWeight,line:getComputedStyle(e).lineHeight}));
 const badType=items.filter(e=>!getComputedStyle(e).fontFamily.includes('Inter')).map(e=>e.outerHTML.slice(0,120));
 const clipped=items.filter(e=>!e.querySelector('p,h1,h2,h3,img,video')).filter(e=>{const s=getComputedStyle(e);return !(Number.parseInt(s.webkitLineClamp,10)>0)&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+3&&s.overflowY==='hidden'&&s.textOverflow!=='ellipsis'}).map(e=>e.textContent.trim().slice(0,60));
 const overflow=[...root.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('[class*=carousel],[class*=marquee],[class*=orbit],[class*=track]')}).slice(0,6).map(e=>e.tagName+'.'+String(e.className).slice(0,90));
 const play=[...document.querySelectorAll('.mec-video-play-disc')].filter(e=>e.getClientRects().length>0).map(e=>({size:getComputedStyle(e).width,icon:getComputedStyle(e.firstElementChild).width}));
 const icons=[...document.querySelectorAll('svg.lucide')].filter(e=>e.getClientRects().length>0).filter(e=>!e.closest('.mec-video-play-disc')).map(e=>({role:e.getAttribute('data-icon-size')||'default',width:parseFloat(getComputedStyle(e).width),stroke:getComputedStyle(e).strokeWidth,cls:e.getAttribute('class')}));
 const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const lum=c=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=c;ctx.fillRect(0,0,1,1);const n=Array.from(ctx.getImageData(0,0,1,1).data);if(n[3]<255)return null;return n.slice(0,3).reduce((a,v,i)=>{v/=255;return a+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0)};
 const contrast=[];for(const e of items){if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;let bg=null;for(let b=e;b;b=b.parentElement){const bs=getComputedStyle(b);if(bs.backgroundImage!=='none'||b.querySelector(':scope > video,:scope > img,:scope > canvas,:scope > .mrf-scene canvas'))break;bg=lum(bs.backgroundColor);if(bg!==null)break}const cs=getComputedStyle(e),fg=lum(cs.color);if(bg!=null&&fg!=null){const ratio=(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05);const large=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.66&&parseFloat(cs.fontWeight)>=700);if(ratio<(large?3:4.5))contrast.push({text:e.textContent.trim().slice(0,60),ratio:Number(ratio.toFixed(2)),cls:String(e.className).slice(0,90)});}}
 const hierarchy=[];let level=0;for(const h of headings){const n=Number(h.tag[1]);if(n>level+1)hierarchy.push(h.text);level=n;}
 return {layoutShift:window.__mecCLS||0,fontLoaded:[...document.fonts].some(face=>face.family==='Inter'&&face.status==='loaded') && document.fonts.check('400 16px Inter')&&document.fonts.check('500 16px Inter')&&document.fonts.check('600 16px Inter')&&document.fonts.check('700 16px Inter'),fonts,badType,headings,hierarchy,contrast,icons,clipped,overflow:document.documentElement.scrollWidth-innerWidth,overflowElements:overflow,play,h1Count:root.querySelectorAll('h1').length};})()`);
 records.push({route,width,...data});
 if(process.env.AUDIT_SCREENSHOTS !== '0' && [1920,768,390,320].includes(width)){
 await evaluate('scrollTo({top:0,behavior:"instant"})');
 const layout=await c('Page.getLayoutMetrics');
 const shot=await c('Page.captureScreenshot',{format:'jpeg',quality:45,captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.min(30000,layout.cssContentSize.height),scale:1}});if(shot?.data)writeFileSync(out+'/'+route.replaceAll('/','-')+'-'+width+'.jpg',Buffer.from(shot.data,'base64'));
 }
 console.log(route,width,JSON.stringify({font:data?.fontLoaded,bad:data?.badType?.length,overflow:data?.overflow,clipped:data?.clipped?.length,h1:data?.h1Count}));
 }
}
writeFileSync(out+'/results.json',JSON.stringify(records,null,2));
if(records.some(x=>x.error||!x.fontLoaded||x.badType.length||x.headings.find(h=>h.tag==='H1')?.size!==(x.width<600?'40px':x.width<1024?'60px':'80px')||x.overflow>1||x.clipped.length||x.contrast.length||x.hierarchy.length))process.exitCode=1;
ws.close();
} finally {chrome.kill()}
