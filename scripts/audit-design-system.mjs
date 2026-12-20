import { writeFileSync, readFileSync, mkdirSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import {spawn} from 'node:child_process';
const out=process.env.AUDIT_OUTPUT || '/tmp/mec-typography-audit-final';mkdirSync(out,{recursive:true});
const profile = mkdtempSync(join(tmpdir(), 'mec-audit-chrome-'));
const chrome=spawn(process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--no-first-run','--no-default-browser-check','--autoplay-policy=no-user-gesture-required',`--user-data-dir=${profile}`,'--remote-debugging-port=0','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try {
let target;
for (let attempt = 0; attempt < 60; attempt++) {
  try {
    const port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
    const response = await fetch('http://127.0.0.1:' + port + '/json/list');
    target = (await response.json()).find(item => item.type === 'page');
    if (target) break;
  } catch {}
  await sleep(200);
}
if (!target) throw new Error('Chrome did not start a DevTools session');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});
let id = 0;
let browserErrors = [];
const pending = new Map();
ws.onmessage = event => {
  const message = JSON.parse(event.data);
  if (message.id) {
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  } else if (message.method === 'Runtime.exceptionThrown') {
    const details = message.params.exceptionDetails;
    browserErrors.push(details.exception?.description || details.text);
  } else if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    const error = message.params.args.map(arg => arg.value ?? arg.description ?? arg.type).join(' ');
    const differences = error.split('\n').filter(line => /^[+-] +[^ ]/.test(line)).slice(0, 16);
    browserErrors.push([error.slice(0, 900), ...differences].join('\n'));
  } else if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) {
    const { status, url } = message.params.response;
    browserErrors.push(status + ' ' + url);
  }
};
const c=(method,params={})=>new Promise((r,j)=>{const timer=setTimeout(()=>j(Error(method+' timed out')),20000);pending.set(++id,m=>{clearTimeout(timer);if(m.error)j(new Error(method + ": " + m.error.message));else r(m.result)});ws.send(JSON.stringify({id,method,params}))});
const evaluate=async(expression)=> (await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true}))?.result?.value;
await c('Page.enable');
await c('Runtime.enable');
await c('Network.enable');
await c('Page.addScriptToEvaluateOnNewDocument',{source:`window.__mecCLS=0;new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__mecCLS+=entry.value}).observe({type:'layout-shift',buffered:true});`});
const app = new URL('../app/', import.meta.url);
const routeFilter = process.env.AUDIT_ROUTES?.split(',');
const routes = readdirSync(app, { recursive: true })
  .filter(file => file === 'page.tsx' || file.endsWith(sep + 'page.tsx'))
  .map(file => file.split(sep).slice(0, -1).join('/'))
  .filter(route => !routeFilter || routeFilter.includes('/' + route)).sort();
const viewportFilter = process.env.AUDIT_WIDTHS?.split(',').map(Number);
const viewports = [
  // Required 15-width MEC matrix (docs/quality-and-resolution-standard.md).
  [320, 640], [360, 800], [390, 844], [430, 932],
  [768, 1024], [960, 640], [1024, 768], [1280, 720], [1366, 768],
  [1440, 900], [1710, 1000], [1920, 1080], [2048, 1280], [2560, 1440], [3840, 2160],
  // Extra logical CSS viewport sizes for common phone/tablet/desktop modes.
  // Actual browser chrome and display scaling can change these dimensions.
  [320, 568], [393, 873], [844, 390], [932, 430],
  [834, 1194], [1024, 1366], [1180, 820],
  [1470, 956], [1728, 1117], [1440, 720],
].filter(([width]) => !viewportFilter || viewportFilter.includes(width));
const base = (process.env.AUDIT_BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
async function checkInteractions(route, width) {
  if (width !== 390 && width !== 1440) return [];
  const tests = [];
  const check = async (name, script) => {
    const passed = await evaluate(script);
    tests.push({ name, passed: passed === true });
  };
  if (width === 390) {
    await check('Mobile menu opens, exposes the program links, and closes on Escape', `(async () => {
      const button = document.querySelector('.mec-menu-button');
      const menu = document.getElementById('mec-mobile-navigation');
      if (!button || !menu || !menu.inert) return false;
      button.click();
      await new Promise(resolve => setTimeout(resolve, 100));
      if (menu.inert || menu.querySelectorAll('a[href*="/programs/"]').length !== 6) return false;
      menu.querySelector('a')?.focus();
      document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await new Promise(resolve => setTimeout(resolve, 100));
      return menu.inert && button.getAttribute('aria-expanded') === 'false' && document.activeElement === button;
    })()`);
  } else {
    await check('Desktop Programs dropdown exposes six degree links', `(async () => {
      const button = [...document.querySelectorAll('.mec-nav-trigger')].find(element => element.textContent.includes('Programs'));
      if (!button) return false;
      button.click();
      await new Promise(resolve => setTimeout(resolve, 180));
      const open = document.querySelectorAll('.mec-nav-dropdown a[href*="/programs/"]').length === 6;
      if (open) button.click();
      return open;
    })()`);
  }
  if (route === 'study-abroad') {
    await check('FAQ and support disclosure toggles', `(() => {
      const summary = document.querySelector('main details:not([open]) > summary');
      if (!summary) return false;
      const before = summary.parentElement.open;
      summary.click();
      return summary.parentElement.open !== before;
    })()`);
  }
  if (['home', 'contact-us', 'campus-life', 'about', ''].includes(route)) {
    await check('FAQ control expands its answer', `(async () => {
      const trigger = document.querySelector('#faq [data-slot="accordion-trigger"]');
      if (!trigger) return false;
      trigger.click();
      await new Promise(resolve => setTimeout(resolve, 150));
      return trigger.getAttribute('aria-expanded') === 'true';
    })()`);
  }
  if (route === 'home') {
    await check('Student video opens and closes its player', `(async () => {
      const button = [...document.querySelectorAll('[data-home-theme] button[aria-label^="Play "]')].find(element => element.getBoundingClientRect().left >= 0);
      const frame = button?.closest('article');
      if (!frame) return false;
      frame.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
      button.click();
      await new Promise(resolve => setTimeout(resolve, 150));
      const dialog = document.querySelector('#mec-site-video-player');
      const video = dialog?.querySelector('video');
      if (!dialog?.open || !video?.getAttribute('src')) return false;
      dialog.querySelector('button')?.click();
      await new Promise(resolve => setTimeout(resolve, 100));
      return !dialog.open && video.paused;
    })()`);
  }
  if (route === 'home' || route === '') {
    await check('Coverflow next control changes the active slide', `(async () => {
      const carousel = document.querySelector('section[aria-roledescription="carousel"]');
      const next = carousel?.querySelector('button[aria-label="Next slide"]');
      const label = () => carousel?.querySelector('button[aria-label^="Play "]')?.ariaLabel;
      const previous = label();
      if (!next || !previous) return false;
      next.focus({ preventScroll: true });
      next.click();
      await new Promise(resolve => setTimeout(resolve, 150));
      return Boolean(label() && label() !== previous);
    })()`);
  }
  if (route === 'study-abroad') {
    await check('Destination filter updates active state and results', `(async () => {
      const option = document.querySelector('.study-gallery-filters button[aria-pressed="false"]');
      const count = document.querySelector('.study-gallery-count');
      if (!option || !count) return false;
      const before = count.textContent;
      option.click();
      await new Promise(resolve => setTimeout(resolve, 150));
      return option.getAttribute('aria-pressed') === 'true' && count.textContent !== before;
    })()`);
  }
  if (route === 'about' || route === 'placements') {
    await check('About CTA bridges the support section and FAQ and links to admissions', `(() => {
      const section = document.querySelector('.ab-buttery-page .career-next-step-section');
      return Boolean(section?.nextElementSibling?.id === 'faq'
        && section.querySelector('a[href*="/programs"]')
        && section.querySelector('a[href*="/contact-us?interest=Admissions"]'));
    })()`);
  }
  if (route === 'contact-us') {
    await check('Contact links point to call, maps, and WhatsApp', `(() => {
      const links = [...document.querySelectorAll('.contact-channels a')].map(link => link.href);
      return links.some(href => href.startsWith('tel:'))
        && links.some(href => href.startsWith('https://www.google.com/maps/'))
        && links.some(href => href.startsWith('https://wa.me/'));
    })()`);
  }
  return tests;
}

const records = [];
for (const route of routes) {
 for (const [width, height] of viewports) {
 // Include touch and mobile viewport behavior rather than testing only a
 // resized desktop browser. Keep the supplied values in CSS pixels.
 const touch = width < 1024 || (width <= 1180 && (height > width || height <= 430 || width === 1180));
 await c('Emulation.setDeviceMetricsOverride', {
   width, height, deviceScaleFactor: 1, mobile: touch,
   screenOrientation: {
     type: width > height ? 'landscapePrimary' : 'portraitPrimary',
     angle: width > height ? 90 : 0,
   },
 });
 await c('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: touch ? 5 : 1 });
 browserErrors = [];
 const navigation = await c('Page.navigate', { url: base + '/' + route });
 for (let attempt = 0; attempt < 60; attempt++) {
   if (await evaluate('document.readyState === "complete" && Boolean(document.querySelector("main"))')) break;
   await sleep(100);
 }
 await evaluate('Promise.race([document.fonts.ready.then(() => true), new Promise(resolve => setTimeout(resolve, 1500))])');
 await sleep(300);
 const data=await evaluate(`(()=>{
 const root=document.querySelector('main');if(!root)return {error:document.title};
 const visible=e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[aria-hidden="true"],.sr-only,.mrf-sr')&&e.getBoundingClientRect().width>2;
 const items=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,button,a,input,label,select,figcaption')].filter(visible);
 const fonts=[...new Set(items.map(e=>getComputedStyle(e).fontFamily))];
 const headings=[...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>({tag:e.tagName,text:e.textContent.trim().slice(0,55),size:getComputedStyle(e).fontSize,weight:getComputedStyle(e).fontWeight,line:getComputedStyle(e).lineHeight}));
 const badType=items.filter(e=>{const family=getComputedStyle(e).fontFamily;return !family.includes('Inter')&&!(e.closest('.mec-ascii-tunnel')&&family.includes('monospace'));}).map(e=>e.outerHTML.slice(0,120));
 const clipped=items.filter(e=>!e.querySelector('p,h1,h2,h3,img,video')).filter(e=>{const s=getComputedStyle(e);return !(Number.parseInt(s.webkitLineClamp,10)>0)&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+3&&s.overflowY==='hidden'&&s.textOverflow!=='ellipsis'}).map(e=>e.textContent.trim().slice(0,60));
 const overflow=[...root.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('[class*=carousel],[class*=marquee],[class*=orbit],[class*=track]')}).slice(0,6).map(e=>e.tagName+'.'+String(e.className).slice(0,90));
 const play=[...document.querySelectorAll('.mec-video-play-disc')].filter(e=>e.getClientRects().length>0).map(e=>({size:getComputedStyle(e).width,icon:getComputedStyle(e.firstElementChild).width}));
 const icons=[...document.querySelectorAll('svg.lucide')].filter(e=>e.getClientRects().length>0).filter(e=>!e.closest('.mec-video-play-disc')).map(e=>({role:e.getAttribute('data-icon-size')||'default',width:parseFloat(getComputedStyle(e).width),stroke:getComputedStyle(e).strokeWidth,cls:e.getAttribute('class')}));
 const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const lum=c=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=c;ctx.fillRect(0,0,1,1);const n=Array.from(ctx.getImageData(0,0,1,1).data);if(n[3]<255)return null;return n.slice(0,3).reduce((a,v,i)=>{v/=255;return a+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0)};
 const contrast=[];for(const e of items){if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;let bg=null;for(let b=e;b;b=b.parentElement){const bs=getComputedStyle(b);if(bs.backgroundImage!=='none'||b.querySelector(':scope > video,:scope > img,:scope > canvas,:scope > .mrf-scene canvas'))break;bg=lum(bs.backgroundColor);if(bg!==null)break}const cs=getComputedStyle(e),fg=lum(cs.color);if(bg!=null&&fg!=null){const ratio=(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05);const large=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.66&&parseFloat(cs.fontWeight)>=700);if(ratio<(large?3:4.5))contrast.push({text:e.textContent.trim().slice(0,60),ratio:Number(ratio.toFixed(2)),cls:String(e.className).slice(0,90)});}}
 const hierarchy=[];let level=0;for(const h of headings){const n=Number(h.tag[1]);if(n>level+1)hierarchy.push(h.text);level=n;}
 return {layoutShift:window.__mecCLS||0,headingFontLoaded:[...document.fonts].some(face=>face.family.replaceAll(String.fromCharCode(34),'')==='Inter'&&face.status==='loaded'),fontLoaded:[...document.fonts].some(face=>face.family==='Inter'&&face.status==='loaded') && document.fonts.check('400 16px Inter')&&document.fonts.check('500 16px Inter')&&document.fonts.check('600 16px Inter')&&document.fonts.check('700 16px Inter'),fonts,badType,headings,hierarchy,contrast,icons,clipped,overflow:document.documentElement.scrollWidth-innerWidth,overflowElements:overflow,play,h1Count:root.querySelectorAll('h1').length};})()`);
 const record = { route: '/' + route, width, height, ...data, ...(navigation?.errorText ? { error: navigation.errorText } : {}) };
 if (process.env.AUDIT_SCREENSHOTS !== '0' && !data?.error) {
   await evaluate(`(async () => {
     for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.9) {
       scrollTo({ top: y, behavior: 'instant' });
       await new Promise(resolve => requestAnimationFrame(resolve));
     }
     scrollTo({ top: 0, behavior: 'instant' });
   })()`);
   await sleep(400);
   const layout = await c('Page.getLayoutMetrics');
   // Tile very long pages vertically to stay within Chrome's capture limits.
   const pageHeight = Math.ceil(layout.cssContentSize.height);
   const tileHeight = 8000;
   for (let y = 0; y < pageHeight; y += tileHeight) {
     const shot = await c('Page.captureScreenshot', {
       format: 'jpeg', quality: 65, captureBeyondViewport: true,
       clip: { x: 0, y, width, height: Math.min(tileHeight, pageHeight - y), scale: 1 },
     });
     if (!shot?.data) throw new Error('Missing screenshot for /' + route + ' at ' + width + '×' + height);
     const file = (route || 'root').replaceAll('/', '-') + '-' + width + 'x' + height;
     writeFileSync(join(out, file + (pageHeight > tileHeight ? '-part-' + (y / tileHeight + 1) : '') + '.jpg'), Buffer.from(shot.data, 'base64'));
   }
 }
 record.interactions = await checkInteractions(route, width);
 record.internalLinks = await evaluate(`[...new Set([...document.querySelectorAll('a[href]')].map(a => a.href).filter(href => href.startsWith(location.origin + '/')))]`);
 record.ids = await evaluate(`[...document.querySelectorAll('[id]')].map(element => element.id)`);
 record.browserErrors = [...new Set(browserErrors)];
 record.failedImages = await evaluate(`[...document.images].filter(image => image.complete && image.currentSrc && !image.naturalWidth).map(image => image.currentSrc)`);
 records.push(record);
 writeFileSync(join(out, 'results.json'), JSON.stringify(records, null, 2));
 console.log(route,width,JSON.stringify({font:data?.fontLoaded,bad:data?.badType?.length,overflow:data?.overflow,clipped:data?.clipped?.length,h1:data?.h1Count}));
 }
}
const baseUrl = new URL(base);
const routeIds = new Map();
for (const record of records) {
  const ids = routeIds.get(record.route) ?? new Set();
  for (const elementId of record.ids ?? []) ids.add(elementId);
  routeIds.set(record.route, ids);
}
const internalLinks = [...new Set(records.flatMap(record => record.internalLinks ?? []))];
const brokenLinks = internalLinks.filter(href => {
  const target = new URL(href);
  const basePath = baseUrl.pathname.replace(/\/$/, '');
  if (basePath && target.pathname !== basePath && !target.pathname.startsWith(basePath + '/')) return true;
  const route = target.pathname.slice(basePath.length).replace(/\/$/, '') || '/';
  if (routeFilter && !routeIds.has(route)) return basePath && route.startsWith(basePath + '/');
  return !routeIds.has(route) || Boolean(target.hash && !routeIds.get(route).has(decodeURIComponent(target.hash.slice(1))));
});
writeFileSync(join(out, 'links.json'), JSON.stringify({ checked: internalLinks.length, brokenLinks }, null, 2));
if(brokenLinks.length || records.some(x=>x.error||!x.fontLoaded||!x.headingFontLoaded||x.badType.length||x.h1Count!==1||x.overflow!==0||x.clipped.length||x.contrast.length||x.hierarchy.length||x.browserErrors.length||x.failedImages?.length||x.interactions.some(test=>!test.passed)))process.exitCode=1;
ws.close();
} finally {
 chrome.kill();
 await Promise.race([new Promise(resolve => chrome.once('exit', resolve)), sleep(1000)]);
 rmSync(profile, { recursive: true, force: true });
}
