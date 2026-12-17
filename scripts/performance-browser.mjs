import assert from 'node:assert/strict';
import path from 'node:path';
import {mkdir,writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
import {startDistServer} from './content-regression-browser.mjs';
import {isAnalyticsUrl,isWorkstationInjectionUrl,fulfillBlockedAnalytics} from './analytics-test-policy.mjs';

const output=path.resolve(process.env.PERFORMANCE_REPORT || 'reports/performance');
const videoDir=process.env.PERFORMANCE_VIDEO_DIR || path.join(output,'videos');
await mkdir(output,{recursive:true});
const server=await startDistServer(path.resolve('dist'));
const browser=await chromium.launch({executablePath:process.env.PERFORMANCE_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,ignoreDefaultArgs:['--hide-scrollbars']});
const report={matrix:[],recovery:[],navigation:[],videos:[],errors:[],analytics:[],passed:false};
const routes=process.env.PERFORMANCE_ROUTES?.split(',')||['/','/en','/proxy-vpn','/guides','/proxy-vpn/luchshie-proksi','/proxy-vpn/proxywing','/guides/youtube-ferma','/crypto-exchange/qr-sbp'];
const routeName=route=>route.replaceAll('/','-').replace(/^-|-$/g,'')||'home';
const recoveryOnly=process.argv.includes('--recovery-only');
async function contextFor(width,theme,slow=true,errors=report.errors) {
  const mobile=width===390;
  const context=await browser.newContext({viewport:{width,height:mobile?844:1000},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  await context.addInitScript(value=>{
    localStorage.setItem('hopscup-site-theme',value);localStorage.setItem('hopscup-analytics-consent','denied');
    window.__layoutShifts=0;
    window.__layoutShiftDetails=[];
    window.__analyticsStarts=[];
    new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.tagName==='SCRIPT'&&/cloudflareinsights\.com|\/_vercel\/insights/.test(node.src))window.__analyticsStarts.push({url:node.src,readyState:document.readyState,load:performance.getEntriesByType('navigation')[0]?.loadEventEnd||0,now:performance.now()});}).observe(document,{childList:true,subtree:true});
    new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput){window.__layoutShifts+=entry.value;window.__layoutShiftDetails.push({value:entry.value,sources:entry.sources?.map(source=>({html:source.node?.outerHTML?.slice(0,220),before:source.previousRect.toJSON(),after:source.currentRect.toJSON()}))});}}).observe({type:'layout-shift',buffered:true});
  },theme);
  const page=await context.newPage();page.setDefaultTimeout(30000);
  page.on('console',message=>{if(['error','warning'].includes(message.type()))errors.push({width,theme,type:message.type(),message:message.text(),url:page.url()});});
  page.on('pageerror',error=>report.errors.push({width,theme,type:'pageerror',message:error.message,url:page.url()}));
  if(mobile&&slow){const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1600000/8,uploadThroughput:750000/8,connectionType:'cellular4g'});}
  return {context,page};
}
async function recordOpening(page,destination) {
  await mkdir(path.dirname(destination),{recursive:true});
  const ffmpeg=spawn(process.env.FFMPEG || 'ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','10','-i','pipe:0','-an','-c:v','libx264','-preset','ultrafast','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',destination],{stdio:['pipe','ignore','pipe'],windowsHide:true});
  let log='';ffmpeg.stderr.on('data',chunk=>{log+=chunk;});
  const finished=new Promise((resolve,reject)=>{ffmpeg.once('error',reject);ffmpeg.once('close',code=>code===0?resolve():reject(Error(log||'ffmpeg failed')));});
  let frame=await page.screenshot({type:'jpeg',quality:85});
  const cdp=await page.context().newCDPSession(page);
  cdp.on('Page.screencastFrame',event=>{frame=Buffer.from(event.data,'base64');void cdp.send('Page.screencastFrameAck',{sessionId:event.sessionId}).catch(()=>{});});
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:85,maxWidth:390,maxHeight:844,everyNthFrame:1});
  const timer=setInterval(()=>ffmpeg.stdin.write(frame),100);
  return async()=>{clearInterval(timer);await cdp.send('Page.stopScreencast');await cdp.detach();ffmpeg.stdin.end();await finished;};
}
try {
  if(!recoveryOnly && !process.env.PERFORMANCE_EXTRAS_ONLY)for(const width of process.env.PERFORMANCE_WIDTHS?.split(',').map(Number)||[1440,390])for(const theme of process.env.PERFORMANCE_THEMES?.split(',')||['dark','light']) {
    const {context,page}=await contextFor(width,theme);
    for(const route of routes) {
      let release;
      const gate=new Promise(resolve=>{release=resolve;});
      await context.route('**/*',async request=>{
        if(isWorkstationInjectionUrl(request.request().url()))return fulfillBlockedAnalytics(request);
        if(isAnalyticsUrl(request.request().url())){
          return fulfillBlockedAnalytics(request);
        }
        if(/\/assets\/index-[\w-]+\.js$/.test(new URL(request.request().url()).pathname))await gate;
        await request.continue().catch(()=>{});
      });
      const response=await page.goto(server.base+route,{waitUntil:'commit',timeout:60000});assert.equal(response.status(),200);
      await page.locator('#root h1').waitFor();
      const before=await page.evaluate(()=>{
        window.__originalHeading=document.querySelector('#root h1');
        return {theme:document.documentElement.dataset.siteTheme,fontWarmup:document.documentElement.dataset.prerenderFonts,background:getComputedStyle(document.body).backgroundColor,headings:document.querySelectorAll('#root h1').length,text:document.querySelector('#root').textContent.length,hydrated:document.documentElement.dataset.hydrated==='true'};
      });
      assert.equal(before.theme,theme);assert.equal(before.headings,1);assert.ok(before.text>100);assert.equal(before.hydrated,false);
      if(route==='/proxy-vpn/proxywing'){
        await page.locator('[data-service-modal-frame]').waitFor();
        assert.equal(await page.evaluate(()=>getComputedStyle(document.body).overflow),'hidden','Direct modal must lock the page before hydration');
      }
      await page.screenshot({path:output+`/${width}-${theme}-${routeName(route)}-prerender.png`});
      release();
      await page.waitForFunction(route=>document.documentElement.dataset.indexPolicyPath===route,route);
      await page.waitForLoadState('networkidle',{timeout:60000});
      report.analytics.push(...await page.evaluate(()=>window.__analyticsStarts));
      const after=await page.evaluate(()=>({theme:document.documentElement.dataset.siteTheme,background:getComputedStyle(document.body).backgroundColor,sameHeading:window.__originalHeading===document.querySelector('#root h1'),headings:document.querySelectorAll('#root h1').length,cls:window.__layoutShifts,shifts:window.__layoutShiftDetails,raw:/Загрузка\.\.\.|Loading\.\.\./.test(document.querySelector('#root').textContent)}));
      report.matrix.push({width,theme,route,fontWarmup:before.fontWarmup,...after});console.log(JSON.stringify(report.matrix.at(-1)));
      assert.equal(after.sameHeading,true,'React replaced prerendered heading: '+route);assert.equal(after.headings,1);assert.equal(after.theme,theme);assert.equal(after.background,before.background);assert.equal(after.raw,false);
      assert.equal(Math.round(after.cls*1000),0,'Visible layout shifted during first paint or hydration: '+route+' (raw CLS '+after.cls+')');
      await context.unroute('**/*');
    }
    await context.close();
  }
  if(!recoveryOnly && !process.env.PERFORMANCE_NO_EXTRAS) {
  // Before hydration these remain ordinary anchors; browser Back restores the catalogue.
  for(const width of [1440,390]) {
    const {context,page}=await contextFor(width,'dark',false);let release;const gate=new Promise(resolve=>{release=resolve;});
    await context.route('**/*',async request=>{if(isAnalyticsUrl(request.request().url())||isWorkstationInjectionUrl(request.request().url()))return fulfillBlockedAnalytics(request);if(/\/assets\/index-[\w-]+\.js$/.test(new URL(request.request().url()).pathname))await gate;await request.continue().catch(()=>{});});
    await page.goto(server.base+'/proxy-vpn',{waitUntil:'commit'});await page.locator('#root h1').waitFor();
    await page.locator('[data-catalog-card="p3"]').getByRole('link',{name:'Подробнее',exact:true}).click({noWaitAfter:true});await page.waitForURL(url=>url.pathname.replace(/\/$/,'')==='/proxy-vpn/proxywing',{waitUntil:'commit'});await page.locator('[data-service-modal-frame]').waitFor();
    await page.goBack({waitUntil:'commit'});await page.waitForURL(server.base+'/proxy-vpn',{waitUntil:'commit'});await page.locator('#root h1').waitFor();release();
    await page.waitForFunction(()=>document.documentElement.dataset.indexPolicyPath==='/proxy-vpn');
    await page.locator('[data-catalog-card="p3"]').getByRole('link',{name:'Подробнее',exact:true}).click();
    await page.waitForFunction(()=>history.state?.offerModal===true);
    await page.reload({waitUntil:'networkidle'});
    await page.waitForFunction(()=>document.documentElement.dataset.indexPolicyPath==='/proxy-vpn/proxywing');
    await page.locator('[data-offer-description] p').first().waitFor();
    await page.getByRole('button',{name:'Закрыть',exact:true}).click();
    await page.waitForURL(server.base+'/proxy-vpn');
    await page.waitForFunction(()=>!document.querySelector('[data-service-modal-frame]')&&getComputedStyle(document.body).overflowY!=='hidden');
    report.navigation.push({width,unhydratedCardLink:true,back:true,catalogModalReload:true,scrollRestored:true});await context.close();
  }
  const withoutJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const staticPage=await withoutJs.newPage();
  for(const route of ['/','/proxy-vpn/proxywing','/guides/youtube-ferma']){
    await staticPage.goto(server.base+route,{waitUntil:'domcontentloaded'});
    assert.equal(await staticPage.locator('h1').count(),1);
    const duplicates=await staticPage.evaluate(()=>{const seen=new Set(),duplicates=[];for(const node of document.querySelectorAll('[id]')){if(seen.has(node.id))duplicates.push(node.id);seen.add(node.id);}return duplicates;});assert.deepEqual(duplicates,[]);
  }
  await withoutJs.close();
  }
  // HTTP 404s exercise the early bootstrap, including when React cannot start.
  if (!process.env.PERFORMANCE_NO_EXTRAS || recoveryOnly) {
    const css = /^\/assets\/index-[\w-]+\.css$/;
    const external = 'https://styles.invalid/assets/index-external.css';
    const cases = [
      ['entry','/proxy-vpn',/\/assets\/index-[\w-]+\.js$/],
      ['styles','/proxy-vpn',/\/assets\/index-[\w-]+\.css$/],
      ['app','/proxy-vpn',/\/assets\/App-[\w-]+\.js$/],
      ['catalogue','/proxy-vpn',/\/assets\/ru-[\w-]+\.js$/],
      ['editorial','/proxy-vpn/proxywing',/\/assets\/p3-[\w-]+\.js$/],
      ['article','/guides/youtube-ferma',/\/assets\/YoutubeFarmGuideArticle-[\w-]+\.js$/],
      ['tools','/proxy-vpn',/\/assets\/CatalogToolsDialogs-[\w-]+\.js$/],
      ['search','/proxy-vpn',/\/assets\/_virtual_client-search-[\w-]+\.js$/],
      ['styles-once','/proxy-vpn',css],
      ['styles-external','/proxy-vpn',/^\/assets\/index-external\.css$/],
      ['styles-app','/proxy-vpn',/^\/assets\/App-[\w-]+\.css$/],
    ];
    for (const lang of ['ru','en']) for (const theme of ['dark','light']) {
      cases.push(['styles-'+lang+'-'+theme, (lang==='en'?'/en':'')+'/proxy-vpn', css, 390, theme]);
    }
    for (const [name,route,pattern,width=1440,theme='dark'] of cases) {
      const {context,page}=await contextFor(width,theme,true,[]);
      let navigations=0, missing=0, restored=false;
      page.on('framenavigated',frame=>{
        if(frame===page.mainFrame() && frame.url().startsWith(server.base)) navigations++;
      });
      await context.route('**/*',request=>{
        const url=request.request().url();
        if (isAnalyticsUrl(url)||isWorkstationInjectionUrl(url)) return fulfillBlockedAnalytics(request);
        if (!restored && pattern.test(new URL(url).pathname)) {
          missing++;
          restored=name==='styles-once';
          return request.fulfill({status:404,contentType:name.startsWith('styles')?'text/css':'application/javascript',body:''});
        }
        return request.continue();
      });
      await page.goto(server.base+route,{waitUntil:'commit'});
      if (name==='search') {
        const input=page.locator('.site-search-field input');
        await Promise.all([page.waitForEvent('framenavigated',frame=>frame===page.mainFrame()),input.fill('missing-chunk')]);
        await input.fill('missing-chunk');
      }
      const panel=page.locator('[data-site-update]');
      const checkStyled=async()=>{
        await page.locator('.site-search-field').waitFor();
        assert.equal(await page.locator('.site-search-field').evaluate(el=>getComputedStyle(el).display),'flex',name);
        assert.equal(await panel.count(),0,name);
      };
      const ignored=name==='styles-external';
      if (ignored) {
        await checkStyled();
        await page.evaluate(href=>new Promise((resolve,reject)=>{
          const link=document.createElement('link');
          link.rel='stylesheet';link.href=href;link.onload=()=>reject(Error('Expected 404'));link.onerror=()=>resolve();
          document.head.append(link);
        }),external);
      }
      const message=!ignored && name!=='styles-once';
      if (message) {
        await panel.waitFor();
        const button=panel.getByRole('button',{name:route.startsWith('/en/')?'Reload the page':'Обновить страницу',exact:true});
        await button.waitFor();
        assert.equal(await panel.count(),1,name);
        assert.equal(await panel.locator('#site-update-title').isVisible(),true,name);
        assert.ok((await button.boundingBox()).height>=44,name);
        await page.screenshot({path:output+'/stale-'+name+'.png'});
      } else {
        await checkStyled();
      }
      await page.waitForTimeout(1000);
      assert.equal(navigations,ignored?1:2,name);
      assert.equal(await page.evaluate(()=>sessionStorage.getItem('hopscup-chunk-reload-attempted')),ignored?null:'1',name);
      assert.equal(await panel.count(),Number(message),name);
      assert.ok(message?missing>=2:missing===1,name);
      report.recovery.push({name,navigations,missing,message});
      console.log(JSON.stringify(report.recovery.at(-1)));
      if (name==='styles') {
        restored=true;
        await Promise.all([page.waitForEvent('framenavigated',frame=>frame===page.mainFrame()),panel.locator('button').click()]);
        await checkStyled();
        assert.equal(navigations,3);
      }
      await context.close();
    }
  }
  if(!process.env.PERFORMANCE_NO_EXTRAS && !recoveryOnly) {
  for(const theme of ['dark','light'])for(const [name,route]of [['home','/'],['card','/proxy-vpn/proxywing']]) {
    const {context,page}=await contextFor(390,theme);
    await context.route('**/*',request=>isAnalyticsUrl(request.request().url())||isWorkstationInjectionUrl(request.request().url())?fulfillBlockedAnalytics(request):request.continue());
    const destination=videoDir+`/phone-${name}-${theme}.mp4`,stop=await recordOpening(page,destination);
    try{await page.goto(server.base+route,{waitUntil:'networkidle',timeout:60000});await page.waitForFunction(route=>document.documentElement.dataset.indexPolicyPath===route,route);await page.waitForTimeout(2500);}finally{await stop();}
    report.videos.push(destination);await context.close();
  }
  }
  assert.deepEqual(report.errors,[]);
  assert.ok(report.analytics.every(entry=>entry.readyState==='complete'&&entry.now>=entry.load),'Analytics began before load');
  report.passed=true;
}catch(error){report.failure=error.stack;throw error;}
finally{await writeFile(output+'/results.json',JSON.stringify(report,null,2));await browser.close();await server.close();}
