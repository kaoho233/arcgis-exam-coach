import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const profile=process.cwd()+'\\work\\edge-'+Date.now();
const browser=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--disable-extensions','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
let id=0,socket;
const timeout=setTimeout(()=>{browser.kill();process.exit(2)},420000);
try{
 for(let n=0;n<120&&!fs.existsSync(profile+'/DevToolsActivePort');n++)await wait(200);
 const port=fs.readFileSync(profile+'/DevToolsActivePort','utf8').split('\n')[0].trim();
 let tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise(resolve=>socket.onopen=resolve);
 let calls={};socket.onmessage=e=>{let m=JSON.parse(e.data);if(calls[m.id])calls[m.id](m.result)};
 const call=(method,params={})=>new Promise(resolve=>{calls[++id]=resolve;socket.send(JSON.stringify({id,method,params}))});
 const js=async expression=>{let o=await call('Runtime.evaluate',{expression,returnByValue:true});if(o.exceptionDetails)throw Error(o.exceptionDetails.exception.description);return o.result.value};
 await call('Page.enable');
 await call('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await call('Page.navigate',{url:fs.readFileSync('work/panel-url.txt','utf8').trim()});
 const ready=async()=>{await wait(400);for(let i=0;i<40;i++){if(await js('!!document.querySelector("#app button")'))return;await wait(200)}throw Error(await js('document.body.innerText'))};
 await ready();
 fs.writeFileSync('work/coach.png',Buffer.from((await call('Page.captureScreenshot')).data,'base64'));

 const act=async(k)=>{await js("document.querySelector('[data-act=\""+k+"\"]').click();true");for(let i=0;i<600;i++){if(await js('!busy'))return;await wait(200)}throw Error('timeout')};
 await js("window.confirm=()=>true;window.alert=x=>console.error(x);pick.value='q08'");
 await act('draw');assert.equal(await js('box.id'),'q08');
 await act('map');assert.equal(await js("app.innerText.includes('载入 dem')"),true);
 await act('hint');assert.equal(await js('box.hints.length'),1);
 await act('check');assert.equal(await js("app.innerText.includes('缺少成果')"),true);
 await act('giveup');await act('exam');
 await act('map');assert.equal(await js("app.innerText.includes('已请求启动 ArcMap')&&box.dest.includes('exam_')"),true);
 for(let i=0;i<3;i++)await act('giveup');
 assert.equal(await js("app.innerText.includes('模拟考　0')"),true);
 await call('Page.navigate',{url:pathToFileURL(process.cwd()+'/game/index.html').href});
 await ready();
 await js("window.confirm=()=>true;window.alert=console.error;window.hit=k=>document.querySelector('[data-a=\"'+k+'\"]').click();hit('lab');hit('one:q08');hit('autograde');true");
 const waitGraded=async()=>{for(let i=0;i<650;i++){if(await js('!p.run.list[p.run.i].pending'))return;await wait(170)}throw Error('check timed out')};
 await waitGraded();
 assert.equal(await js("p.verified.q08?.passed"),false,await js('app.innerText'));
 await js("hit('lab');hit('one:q11');hit('autograde');true");
 await waitGraded();
 assert.equal(await js("p.verified.q11?.passed&&p.run.list[0].ok"),true,await js('app.innerText'));
 fs.writeFileSync('work/bridge.png',Buffer.from((await call('Page.captureScreenshot')).data,'base64'));
 await js("hit('next');hit('report');true");
 assert.equal(await js("validProgress(JSON.parse(JSON.stringify({app:'arc-coach-v2',progress:p}))).verified.q11.passed"),true);
 assert.equal(await js("Array.from({length:100},()=>draw()).every(ids=>ids.length===20&&new Set(ids.map(id=>db[id].topic)).size===20&&new Set(ids.map(id=>db[id].chapter)).size===9)"),true);
 await js("hit('home');hit('smart');true");
 assert.equal(await js("p.run.list.length"),8);
 console.log('PASS two live file -> ArcPy checks, save backup, 100 exam draws and smart review');
 const guideUrl=pathToFileURL(process.cwd()+'/game/training.html').href;
 await call('Page.navigate',{url:guideUrl});await ready();
 assert.equal(await js("page==='guide'&&lead.current().id==='start'&&COURSE.length===30"),true);
 const slide=async k=>{
    await js("document.querySelector('[data-guide=\""+k+"\"]').click();true");
    for(let n=0;n<760;n++){if(await js('!lead.busy'))return;await wait(180)}
    throw Error('lesson timeout')
 };
 fs.writeFileSync('work/guide.png',Buffer.from((await call('Page.captureScreenshot')).data,'base64'));
 await slide('open');
 assert.equal(await js("lead.status.includes('Blocks')"),true,await js('lead.status'));
 await slide('next');
 await wait(600);
 assert.deepEqual(JSON.parse(fs.readFileSync('work/test-step.json','utf8')),{id:'start',index:1});
 await call('Page.reload');await ready();
 assert.equal(await js("lead.index()"),1);
 await slide('prev');await slide('step3');await slide('check');
 assert.equal(await js("lead.feedback?.passed===false&&lead.done()===0&&app.innerText.includes('first10.shp')"),true,await js('app.innerText'));
 await js("window.confirm=()=>true;window.hit=k=>document.querySelector('[data-a=\"'+k+'\"]').click();hit('lab');hit('one:q11');hit('guideq:q11');true");
 assert.equal(await js("lead.current().id"),'q11');
 await slide('next');await slide('part');
 assert.equal(await js('lead.feedback?.passed&&lead.feedback.part&&lead.done()===0'),true,await js('app.innerText'));
 await slide('next');await slide('check');
 assert.equal(await js('lead.done()===1&&p.verified.q11.passed&&p.run.list[0].ok'),true);
 const xp=await js('p.xp');
 await slide('check');assert.equal(await js('p.xp'),xp);
 await js("hit('quiz');hit('next');hit('guide');true");
 await js("hit('exam');hit('realexam');true");
 for(let n=0;n<50&&await js("document.querySelector('[data-a=realexam]').disabled");n++)await wait(120);
 assert.equal(await js("document.getElementById('examConnection').textContent.includes('已请求')"),true);
 await js("hit('guide');true");
 await slide('d1');assert.equal(await js("lead.current().id"),'start');
 await slide('d2');assert.equal(await js("lead.current().id"),'q08');
 await slide('to'+await js("COURSE.findIndex(x=>x.id==='q18')"));
 await slide('step5');await slide('check');
 assert.equal(await js("lead.feedback?.passed===false&&lead.done()===1"),true,await js('app.innerText'));
 await call('Emulation.setDeviceMetricsOverride',{width:375,height:810,deviceScaleFactor:1,mobile:false});
 assert.equal(await js(`(()=>{
   const state=lead.state();let count=0;lead.feedback=null;
   for(let [j,task] of COURSE.entries()){
      state.pos=j;
      for(let i=0;i<task.steps.length;i++){
         state.steps[task.id]=i;go('guide');
         if(document.documentElement.scrollWidth>375||!app.innerText.includes(task.steps[i].why)||!app.innerText.includes(task.steps[i].expect))throw Error(task.id+' '+i);
         count++;
      }
   }return count
 })()`),87);
 console.log('PASS 30 lessons, 87 compact steps, real MXD, saved focus, missing work, partial + full check and linked quiz');
 await call('Page.navigate',{url:fs.readFileSync('work/panel-url.txt','utf8').trim()});await ready();
 await act('quit');
 console.log('PASS live panel: draw, hint, check missing, give up, exam, quit')
}finally{clearTimeout(timeout);if(socket?.readyState===1)socket.send(JSON.stringify({id:++id,method:'Browser.close'}));else browser.kill();socket?.close()}
