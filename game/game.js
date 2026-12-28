'use strict';
const $=s=>document.querySelector(s), root=$('#app'), names={2:'ArcMap 应用基础',3:'空间数据采集与组织',4:'数据转换与处理',5:'可视化与地图输出',7:'矢量空间分析',8:'栅格空间分析',9:'三维分析',10:'空间统计分析',11:'空间分析建模'},types={choice:'参数选择',order:'步骤排序',locate:'工具定位',practice:'ArcMap 实操'}, chapters=Object.keys(names).map(Number),db=Object.fromEntries(BANK.map(x=>[x.id,x])),key='arc-coach-v1';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const b=(label,act,cls='',dis=false)=>`<button class="${cls}" data-a="${act}" ${dis?'disabled':''}>${label}</button>`, tag=x=>`<span class="badge">${x}</span>`, bar=(n,m)=>`<progress value="${n}" max="${m}"></progress>`, date=()=>new Date().toLocaleDateString('sv-SE'), cap=(n)=>String(n).padStart(2,'0');
let p=JSON.parse(localStorage.getItem(key)||'null')||{xp:0,coins:8,streak:0,wrong:[],fav:[],stars:{},history:[],log:{},day:'',done:0};
p.learn??={};p.verified??={};
if(p.run)for(const a of p.run.list)delete a.pending;
const stages=chapters.flatMap(c=>[...new Set(BANK.filter(x=>x.chapter===c).map(x=>x.stage))].sort((a,b)=>a-b).map(s=>({c,s,k:c+'-'+s,ids:BANK.filter(x=>x.chapter===c&&x.stage===s).map(x=>x.id)})));
const save=()=>localStorage.setItem(key,JSON.stringify(p)),rank=()=>p.xp>=1800?'总工':p.xp>=900?'工程师':p.xp>=300?'技术员':'实习生';
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function draw(){
 const pool=shuffle(BANK.filter(q=>!q.check)),seen=new Set(),chosen=[];
 function take(matches){let q=pool.find(x=>!seen.has(x.topic)&&matches(x));if(q){chosen.push(q.id);seen.add(q.topic)}}
 for(const c of chapters){take(x=>x.chapter===c&&x.type==='choice');take(x=>x.chapter===c&&x.type!=='choice')}
 take(x=>x.freq==='高');take(()=>true);
 return shuffle(chosen)
}
function start(ids,mode,stage=null){
 if(p.run&&!confirm('开始新练习将结束当前未交卷的进度，继续吗？'))return;
 let list=ids.map(id=>{let q=db[id],opts=shuffle(q.options||q.steps);if(q.type==='order'&&opts.join()==q.steps.join())opts.reverse();return {id,opts,pick:[]}});
 p.run={mode,stage,list,i:0,started:Date.now(),end:mode==='exam'?Date.now()+3600000:0};go('quiz')
}
let page='',arg;
const menu={home:'章节地图',guide:'实机带练',exam:'模拟考场',lab:'实操训练',quick:'考前速查',wrong:'错题本',fav:'收藏',report:'学习报告'};
function head(){
 if(p.day!==date()){p.day=date();p.done=0}
 $('#stats').textContent=rank()+'　'+p.xp+' XP　/　连击 '+p.streak+'　/　提示币 '+p.coins;
 $('#nav').innerHTML=Object.entries(menu).map(([k,v])=>b(v+(p[k] instanceof Array?' '+p[k].length:''),k,k===page?'on':'')).join('')+(p.run?b('继续作答','quiz','on'):'');
 save()
}
function terrain(){return '<svg viewBox="0 0 500 340" fill="none" aria-hidden="true">'+Array.from({length:34},(_,i)=>`<path transform="translate(275 175) scale(${.09+i*.048})" d="M-184 -33C-160 -134 -77 -62 -15 -104S106 -175 141 -88S87 2 150 77S7 151 -29 109S-205 84 -184 -33Z" stroke="#60d5be" stroke-width="${i%5?1:2}"/>`).join('')+'<path d="M97 214L176 168 255 186 328 93 386 108" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="328" cy="93" r="9" fill="#ffe7a2"/><circle cx="176" cy="168" r="6" fill="white"/></svg>'}
function home(){
 const next=stages.find(s=>!p.stars[s.k]),n=Object.keys(p.stars).length;
 return `<div class="hero">${terrain()}<small>GIS  /  实验训练路线　${n} / ${stages.length} 关</small><h1>${p.run?'继续上次练习':next?'第 '+next.c+' 章 · '+names[next.c]:'全章通关'}</h1><p>${chapters.length} 章 · ${BANK.length} 题 · ${BANK.filter(q=>q.check).length} 道实操 · 累计 ${Object.values(p.stars).reduce((a,b)=>a+b,0)} ★</p>${p.run?b('继续作答 →','quiz'):next?b('进入第 '+next.s+' 关 →','stage:'+next.k):b('挑战模拟考','exam')}</div>
 <div class="guideEntry"><div><small>ARCMAP　/　实机带练</small><h2>两天带练计划 · 30 个实验</h2><span>跟着步骤操作，在 ArcMap 里交出成果。已通过 ${lead.done()} 节</span></div>${b('进入实机带练 →','guide','primary')}</div>
 ${plan()}<div class="row"><h2>章节地图</h2><small>每关答对 60% 解锁下一关 · 知识卡随时可读</small></div><div class="grid">${chapters.map(c=>{
 let ls=stages.filter(x=>x.c===c),passed=ls.filter(x=>p.stars[x.k]).length;
 return `<article class="route ${next?.c===c?'active':''}"><div class="row"><span class="num ok">${cap(c)}</span>${b('知识卡 ↗','cards:'+c,'link')}</div><h2>${names[c]}</h2><small>${ls.flatMap(s=>s.ids).length} 题　已过 ${passed} / ${ls.length} 关</small>${bar(passed,ls.length)}<div class="flex">${ls.map(s=>{let locked=!p.stars[s.k]&&s!==next;return b('第 '+s.s+' 关<br>'+(locked?'未解锁':p.stars[s.k]?'★'.repeat(p.stars[s.k]):s.ids.length+' 题'),'stage:'+s.k,s===next?'primary':p.stars[s.k]?'gold':'',locked)}).join('')}</div></article>`
 }).join('')}</div>`
}
const listSteps=q=>'<ol>'+q.steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>';
const path=q=>`<div class="path">${esc(decodeURI(new URL('../'+q.dataPath,location.href).pathname).replace(/^\/([A-Z]:)/i,'$1').replaceAll('/','\\'))}</div>`;
function explain(q){return `<div class="note"><b>${esc(q.tool)}</b><br>${esc(q.explanation)}</div>${listSteps(q)}<p class="bad">易错点　${esc(q.pitfalls.join(' '))}</p>`}
function cards(search=''){
 let pool=BANK.filter(x=>page==='quick'?x.quick:x.type==='choice'&&x.chapter==arg).filter(x=>JSON.stringify(x).toLowerCase().includes(search.toLowerCase()));
 return pool.map(q=>`<article><small>第 ${q.chapter} 章　·　${esc(q.title)}</small><h3 class="ok">${esc(q.tool)}</h3><p>${esc(q.steps.slice(1,3).join(' → '))}</p><div class="bad">易错点　${esc(q.pitfalls[0])}</div><details><summary>展开步骤和数据</summary>${path(q)}${listSteps(q)}${esc(q.explanation)}</details>${b('练一下','one:'+q.id)}</article>`).join('')||'没有匹配项'
}
function quiz(){
 let r=p.run,a=r.list[r.i],q=db[a.id],exam=r.mode=='exam',ordered=q.type==='order',pr=q.type==='practice',marked=a.ok!==undefined;
 let input=pr?practical(a,q):
 (ordered?'<small>依次点击步骤，再点已选步骤可撤销。</small><div class="note">'+(a.pick.map((v,j)=>b((j+1)+'　'+esc(v),'undo:'+j,'option',marked)).join('')||'从下方选择第一步')+'</div>':'')+
 a.opts.map((v,j)=>ordered&&a.pick.includes(v)?'':b((ordered?'＋':String.fromCharCode(65+j))+'　'+esc(v),'pick:'+j,'option '+(a.pick.includes(v)?'sel':''),marked)).join('');
 return `<div class="quiz"><article><div class="row"><b>${exam?'模拟考场':r.stage?'关卡 '+r.stage:'专项练习'}　${r.i+1} / ${r.list.length}</b>${exam?'<span id="clock"></span>':b(p.fav.includes(q.id)?'★ 已收藏':'☆ 收藏','star','gold')}</div>${bar(r.i+(marked?1:0),r.list.length)}
 ${tag('第 '+q.chapter+' 章')} ${tag(types[q.type])} ${tag(q.freq+'频 · 难度 '+q.difficulty)}<h2>${esc(q.type==='choice'?(q.topic===30?'气象站缓冲面边界处理':q.topic===44?'Stowe 源点的欧氏距离':q.title):q.id+' · '+types[q.type])}</h2>
 <p>${esc(q.prompt)}</p>${resource(q)}${marked?'':input}
 ${a.hint?'<div class="note">提示　'+esc(q.type==='locate'?q.tool.split('→')[0]:q.steps[0])+'</div>':''}
 ${marked?review(a):''}
 <div class="row">${exam?b('上一题','jump:'+(r.i-1),'',!r.i):marked?'':b('提示 −1 币','hint','',a.hint||!p.coins||a.self)}
 ${exam?(r.i===19?b('交卷','submit','primary'):b('下一题 →','jump:'+(r.i+1),'primary')):marked?b(r.i+1===r.list.length?'查看战报':'下一题 →','next','primary'):pr?'':b('确认答案','mark','primary',!complete(a))}</div></article>
 ${exam?'<article><div class="row"><b>答题卡</b>'+b('提前交卷','submit')+'</div><div class="flex compact">'+r.list.map((v,i)=>b(i+1,'jump:'+i,i===r.i?'primary':complete(v)?'sel':'')).join('')+'</div></article>':''}</div>`
}
function complete(a){let q=db[a.id];return a.pick.length===(q.type==='order'?q.steps.length:1)}
function grade(a,manual){
 if(a.ok!==undefined)return;
 let q=db[a.id];a.ok=manual??(JSON.stringify(a.pick)===JSON.stringify([q.answer].flat()));
 if(manual!==undefined)a.pick=[manual?'自评符合':'自评未通过'];
 let previous=p.learn[q.id],chain=a.ok?(previous?.chain||0)+1:0;
 const delay=a.ok?[1,3,7,14,30][Math.min(chain-1,4)]*86400000:600000;
 p.learn[q.id]={chain,due:Date.now()+delay,attempts:(previous?.attempts||0)+1};
 let t=p.log[q.chapter]??={yes:0,total:0};t.total++;if(complete(a))p.done++;
 p.wrong=p.wrong.filter(x=>x!==a.id);
 if(a.ok){t.yes++;p.streak++;p.xp+=10*q.difficulty;if(p.streak%5===0)p.coins++}
 else{p.streak=0;p.wrong.push(a.id)}
}
function review(a){let q=db[a.id];return `<h3 class="${a.ok?'ok':'bad'}">${a.ok?'✓ 正确':'需要复习'}</h3><p>你的作答　${esc(a.pick.join(' → ')||'未答')}</p><p>参考答案　${esc([q.answer].flat().join(' → '))}</p>${explain(q)}`}
function finish(){
 let r=p.run;if(!r)return;r.list.forEach(a=>grade(a));let ratio=r.list.filter(a=>a.ok).length/r.list.length;
 r.elapsed=r.started?Math.min(r.end||Date.now(),Date.now())-r.started:0;
 r.score=Math.round(ratio*100);r.date=new Date().toLocaleString();r.stars=ratio>=1?3:ratio>=.8?2:ratio>=.6?1:0;
 if(r.stage&&r.stars)p.stars[r.stage]=Math.max(p.stars[r.stage]||0,r.stars);
 p.history.unshift(r);p.history=p.history.slice(0,30);p.run=null;go('result',0)
}
function results(){
 let r=p.history[arg],weak=chapters.map(c=>{let group=r.list.filter(a=>db[a.id].chapter===c),bad=group.filter(a=>!a.ok).length;return bad?'第 '+c+' 章 '+names[c]+'　错 '+bad+' / '+group.length+' 题':''}).filter(Boolean);
 return `<div class="hero"><small>${esc(r.date)}${r.elapsed?"　用时 "+Math.floor(r.elapsed/60000)+" 分 "+Math.floor(r.elapsed/1000%60)+" 秒":""}</small><h1>${r.score} 分　${r.stage?(r.stars?'★'.repeat(r.stars):'再试一次'):r.mode==='exam'?'模拟考成绩':'专项成绩'}</h1>${b('返回章节地图','home')} ${b('复习错题','wrong')}</div><article><h3>薄弱章节</h3>${weak.join('<br>')||'本次全部答对。'}</article><h2>逐题解析</h2>${r.list.map((a,i)=>`<details><summary class="${a.ok?'ok':'bad'}">${i+1}　${a.ok?'✓':'×'}　${esc(db[a.id].title)}</summary>${esc(db[a.id].prompt)}${review(a)}${b('重练','one:'+a.id)}</details>`).join('')}`
}

function md(){return ['# ArcGIS 上机学习报告','实机带练已验收 '+lead.done()+' / 30 节',date()+'　'+rank()+'　'+p.xp+' XP　已通关 '+Object.keys(p.stars).length+' / '+stages.length,'## 各章答对 / 尝试',...chapters.map(c=>'- 第 '+c+' 章 '+names[c]+'　'+(p.log[c]?.yes||0)+' / '+(p.log[c]?.total||0)),'## 待复习',...p.wrong.map(id=>'- '+id+' '+db[id].title+'　'+db[id].pitfalls.join(' ')),'## 实操实测',...Object.entries(p.verified).map(([id,t])=>'- '+id+' '+db[id].title+'　'+(t.passed?'通过':'未通过')+'　'+t.time),'## 最近成绩',...p.history.map(r=>'- '+r.date+'　'+(r.stage|| (r.mode==='exam'?'模拟考':'专项'))+'　'+r.score+' 分')].join('\n\n')}
function render(){
 if(page==='guide')return lead.render();
 if(page==='home')return home();
 if(page==='quiz')return quiz();
 if(page==='result')return results();
 if(page==='exam')return `<div class="hero">${terrain()}<small>60 分钟　/　100 分</small><h1>模拟考场</h1><p>每章各抽一题选择和一题排序或定位，另抽两题。共 20 个主题，每题 5 分。可回看修改，到时自动交卷。</p><p>关闭页面仍计时。</p>${b('开始考试','begin')}</div><article><h2>ArcMap 实操模拟考</h2><p>随机 3 题，60 分钟。每题在全新的目录中打开地图、做完并提交一次。点下方按钮进入教练，再点「实操模拟考」开始计时。</p>${b('打开实操考场 ↗','realexam','primary')}<p class="muted" id="examConnection" role="status">请先运行「打开网页带练.bat」。</p></article>`;
 if(page==='cards'||page==='quick')return '<h2>'+(page==='quick'?'考前速查 · '+BANK.filter(x=>x.quick).length+' 条':names[arg]+' · 知识卡')+'</h2><input id="search" placeholder="搜索工具、参数或易错点"><div id="cards">'+cards()+'</div>';
 if(page==='report')return reportPanel();
 if(page==='lab')return labPage();
 let ids=page==='lab'?BANK.filter(q=>q.check).map(q=>q.id):p[page];
 return '<div class="row"><h2>'+menu[page]+' · '+ids.length+'</h2>'+(ids.length?b('随机练习','retry','primary'):'')+'</div>'+ids.map(id=>b(id+' · 第 '+db[id].chapter+' 章 · '+types[db[id].type]+'　'+esc(db[id].title),'one:'+id,'option')).join('')+(ids.length?'':'<article>这里暂时没有题目。</article>')
}
function go(k=page,v=arg,scroll=true){page=k;arg=v;head();root.innerHTML=render();if(scroll)window.scrollTo(0,0);tick()}
function tick(){let r=p.run;if(!r?.end)return;
 let sec=Math.ceil((r.end-Date.now())/1000);
 if(sec<=0)return finish();
 if($('#clock'))$('#clock').textContent=cap(Math.floor(sec/60))+':'+cap(sec%60)
}
document.addEventListener('input',e=>{if(e.target.id==='labQuery')$('#labList').innerHTML=labList();if(e.target.id==='search')$('#cards').innerHTML=cards(e.target.value)});
document.addEventListener('click',e=>{
 let z=e.target.closest('button[data-a]');if(!z||z.disabled)return;
 let [k,v]=z.dataset.a.split(':'),r=p.run,a=r?.list[r.i],q=a&&db[a.id];
 if(r?.end&&Date.now()>=r.end)return finish();
 if(r?.end&&['realexam','guideq','guide','quick','lab','fav','wrong','report','home','exam','cards'].includes(k))return alert('请先交卷，考试中暂不开放学习资料。');
 switch(k){
 case 'realexam':{
  const note=$('#examConnection');z.disabled=true;
  lead.api('panel').then(()=>note.textContent='已请求打开本机教练，若有未完成的训练会先恢复。').catch(()=>note.textContent='请先运行「打开网页带练.bat」，再打开考场。').finally(()=>z.disabled=false);
  return
 }
 case 'guideq':{
  const pos=COURSE.findIndex(task=>task.id===v);
  if(pos>=0&&!lead.busy){lead.state().pos=pos;lead.filter=0;lead.feedback=null;lead.status='';go('guide');lead.api('focus').catch(()=>{})}
  return
 }
 case 'smart':return start(recommend(),'drill');
 case 'autograde':return autoGrade(a,q,z);
 case 'backcheck':a.self=false;break;
 case 'copy':{const txt=v==='in'?inputPath(q):outputPath(q);navigator.clipboard.writeText(txt).then(()=>z.textContent='已复制').catch(()=>prompt('请复制以下路径',txt));return}
 case 'weak':return start(p.wrong.filter(id=>db[id].chapter==v),'drill');
 case 'backup':return downloadFile('ArcGIS-进度-'+date()+'.json',JSON.stringify({app:'arc-coach-v2',progress:p}),'application/json');
 case 'restore':$('#savedFile').value='';$('#savedFile').click();return;
 case 'stage':return start(stages.find(x=>x.k===v).ids,'stage',v);
 case 'begin':return start(draw(),'exam');
 case 'one':return start([v],'drill');
 case 'retry':return start(shuffle(page==='lab'?BANK.filter(q=>q.check).map(q=>q.id):p[page]).slice(0,8),'drill');
 case 'star':p.fav=p.fav.includes(q.id)?p.fav.filter(x=>x!==q.id):p.fav.concat(q.id);break;
 case 'hint':a.hint=true;p.coins--;break;
 case 'pick':a.pick=q.type==='order'?[...a.pick,a.opts[v]]:[a.opts[v]];break;
 case 'undo':a.pick.splice(+v,1);break;
 case 'ready':a.self=true;break;
 case 'self':grade(a,v==='y');break;
 case 'mark':grade(a);break;
 case 'next':if(++r.i===r.list.length)return finish();return go();
 case 'jump':r.i=+v;return go();
 case 'submit':if(confirm('已完成 '+r.list.filter(complete).length+' / 20 题，确定交卷？'))finish();return;
 case 'download':{let x=document.createElement('a');x.href=URL.createObjectURL(new Blob(['\ufeff',md()],{type:'text/markdown'}));x.download='学习报告-'+date()+'.md';x.click();setTimeout(()=>URL.revokeObjectURL(x.href),1000);return}
 default:return go(k,v)
 }
 go(page,arg,false)
});
// Local-only companion. No network is attempted until the student presses "ArcPy".
const inputPath=q=>decodeURIComponent(new URL('../'+q.dataPath,location.href).pathname).replace(/^\/([A-Z]:)/i,'$1').replaceAll('/','\\');
const outputPath=q=>inputPath({dataPath:'workspace/'+q.id+'/'});
function resource(q){
 return `<details class="files" ${q.check?'open':''}><summary>实验副本 · ${esc(q.dataPath.split('/').at(-1))}</summary>
 <div class="row"><small>输入数据</small>${b('复制路径','copy:in','link')}</div><div class="path">${esc(inputPath(q))}</div>
 ${q.check?`<div class="row"><small>交付目录</small>${b('复制目录','copy:out','link')}</div><div class="path">${esc(outputPath(q))}</div><p>${q.answer.map(x=>tag(esc(x))).join(' ')}</p>`:''}</details>`
}
function session(){
 return new Promise((resolve,reject)=>{
  const s=document.createElement('script');window.arcSession=null;
  s.src='session.js?time='+Date.now();
  s.onload=()=>{s.remove();resolve(window.arcSession)};
  s.onerror=()=>{s.remove();reject(Error('无法读取本机教练状态'))};
  document.head.append(s)
 })
}
async function autoGrade(a,q,z){
 if(a.pending)return;
 const status=$('#gradeStatus');
 z.disabled=true;z.textContent='正在检查…';a.pending=true;
 status.textContent='首次加载 ArcPy 可能需要几十秒，检查期间可以切回 ArcMap。';
 try{
  const route=await session();
  if(!/^\/practice-[a-f0-9]{32}$/.test(route))throw Error('请先双击“启动教练.bat”，保留教练窗口，再回这里重试。');
  const res=await fetch('http://127.0.0.1:49718'+route,{method:'POST',body:q.id,credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(150000)});
  if(!res.ok)throw Error('连接已失效，请重新打开教练。');
  const result=await res.json();
  if(result.error)throw Error(result.error);
  if(result.id!==q.id||typeof result.passed!=='boolean'||!Array.isArray(result.diff))throw Error('检查结果与本题不一致。');
  if(p.run?.list[p.run.i]!==a||a.ok!==undefined)return;
  a.inspect={passed:result.passed,diff:result.diff.map(String),time:new Date().toLocaleString()};
  p.verified[q.id]=a.inspect;
  if(result.passed){grade(a,true);a.pick=['ArcPy 实测通过']}
  go(page,arg,false)
 }catch(e){
  status.textContent=e.name==='TypeError'||e.name==='TimeoutError'?'连接失败或超时。请打开“启动教练.bat”，若浏览器限制本机访问，可直接在教练检查后回来自评。':e.message
 }finally{
  delete a.pending;z.disabled=false;z.textContent='ArcPy 检查成果';save()
 }
}
function practical(a,q){
 if(a.self)return `<h3>对照步骤逐项自评</h3>${explain(q)}<div class="flex">${b('全部符合','self:y','primary')} ${b('尚未符合','self:n')} ${b('返回检测','backcheck')}</div>`;
 let trouble=a.inspect&&!a.inspect.passed;
 return `<div class="note">${q.minutes} 分钟参考用时 · 请按指定名称保存，确认当前目录中没有旧成果。</div>
 <div class="flex">${b('逐步带练','guideq:'+q.id,'primary')}${b('ArcPy 检查成果','autograde')}${b('我做好了 · 自评','ready')}${b('放弃并看解析','self:n','link')}</div>
 <p id="gradeStatus" aria-live="polite" class="muted">运行“打开网页带练.bat”后，可用 ArcMap 打开地图并检查上方目录。通过后记分，失败可修改后再查。</p>
 ${trouble?`<div class="issues"><b>上次未通过 · ${esc(a.inspect.time)}</b><ul>${a.inspect.diff.map(v=>'<li>'+esc(v)+'</li>').join('')}</ul><b>复查建议</b><p>${esc(a.inspect.diff.some(x=>x.includes('缺少成果'))?'先在目录窗口中刷新输出文件夹，核对扩展名和 GDB 内层级。':q.pitfalls.join(' '))}</p></div>`:''}`
}
function due(){
 return Object.entries(p.learn).filter(([id,t])=>db[id]&&t.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id)
}
function recommend(){
 let dueIds=due(),priority=[...new Set([...p.wrong,...dueIds])];
 const score=c=>{let v=p.log[c];return v?v.yes/v.total:1};
 let pool=shuffle(BANK.filter(q=>!p.learn[q.id]&&q.type!=='practice')).sort((x,y)=>score(x.chapter)-score(y.chapter));
 return [...new Set([...priority,...pool.map(x=>x.id),...shuffle(BANK).map(x=>x.id)])].slice(0,8)
}
function plan(){
 let dueIds=due();
 let weakest=chapters.filter(c=>p.log[c]?.total&&p.log[c].yes<p.log[c].total).sort((a,b)=>p.log[a].yes/p.log[a].total-p.log[b].yes/p.log[b].total)[0];
 return `<div class="plan"><div><small>复习计划</small><h2>${weakest?'优先复习 · '+names[weakest]:'今日练习'}</h2>
 <p>${p.wrong.length} 道错题　·　${dueIds.length} 道到期　·　${Object.values(p.verified).filter(a=>a.passed).length} 道实操实测通过</p></div>
 <div><div class="row"><small>今日目标</small><b>${p.done} / 10</b></div>${bar(Math.min(p.done,10),10)}</div>
 ${b('针对练习 8 题 →','smart','primary')}</div>`
}
function labPage(){
 return `<div class="row"><h2>实操训练</h2>${b('随机练习','retry','primary')}</div>
 <p>每题使用独立成果目录。启动教练后，可在游戏内直接用 ArcPy 检查。</p>
 <div class="filters"><input id="labQuery" placeholder="搜题号、工具、数据文件或操作"><select id="labChapter" aria-label="章节"><option value="">全部章节</option>${chapters.filter(c=>BANK.some(x=>x.check&&x.chapter===c)).map(c=>'<option value="'+c+'">第 '+c+' 章</option>').join('')}</select><select id="labStatus" aria-label="检查状态"><option value="">全部状态</option><option value="todo">未实测通过</option><option value="passed">实测通过</option></select></div><div id="labList">${labList()}</div>`
}
function labList(){
 let key=($('#labQuery')?.value||'').trim().toLowerCase(),chapter=$('#labChapter')?.value,status=$('#labStatus')?.value;
 let qs=BANK.filter(q=>q.check&&(!chapter||chapter==q.chapter)&&(!status||(status==='passed')===!!p.verified[q.id]?.passed)&&[q.id,q.title,q.tool,q.dataPath,q.prompt,...q.steps].join(' ').toLowerCase().includes(key)).sort((a,b)=>a.id.localeCompare(b.id));
 return '<small>共 '+qs.length+' 题</small><div class="grid lab">'+qs.map(q=>`<article><div class="row">${tag(q.id+' · 第 '+q.chapter+' 章')}<small>${q.minutes} 分钟</small></div><h3>${esc(q.title)}</h3><small>${esc(q.tool)}</small><div class="row"><span class="${p.verified[q.id]?.passed?'ok':'muted'}">${p.verified[q.id]?.passed?'✓ 实测通过':p.verified[q.id]?'请复查':p.learn[q.id]?'已自评':'未练习'}</span>${b('进入实操 →','one:'+q.id)}</div></article>`).join('')+'</div>'
}
function reportPanel(){
 let exam=p.history.filter(a=>a.mode==='exam').slice(0,8).reverse();
 return `<article><div class="row"><h2>学习报告</h2><div class="flex compact">${b('导出 Markdown','download','primary')}${b('备份进度','backup')}${b('恢复存档','restore')}<input id="savedFile" type="file" hidden accept=".json"></div></div>
 <p>已尝试 ${Object.keys(p.learn).length} / ${BANK.length} 题 · 实机带练 ${lead.done()} / ${COURSE.length} 节 · 待复习 ${p.wrong.length} 题 · 最近实测通过 ${Object.values(p.verified).filter(x=>x.passed).length} 题</p>
 ${exam.length?'<h3>近 '+exam.length+' 场模拟考</h3><div class="trend">'+exam.map(x=>'<div title="'+esc(x.date)+'"><b>'+x.score+'</b><i style="height:'+Math.max(2,Math.min(100,x.score))+'px"></i><small>'+esc(x.date.split(' ')[0])+'</small></div>').join('')+'</div>':''}
 <small>备份包含本机游戏进度与最近 30 次成绩，不包含 GIS 文件。单题复习记录从升级后开始。</small></article>
 <div class="grid">${chapters.map(c=>{let t=p.log[c]||{yes:0,total:0},bad=p.wrong.filter(id=>db[id]?.chapter===c);return `<article><h3>${names[c]}</h3><div class="row">${t.yes} / ${t.total} 正确 <b>${t.total?Math.round(t.yes/t.total*100)+'%':'未练'}</b></div>${bar(t.yes,t.total||1)}<div class="flex">${b('知识卡','cards:'+c)}${b('重练 '+bad.length+' 题','weak:'+c,'',!bad.length)}</div></article>`}).join('')}</div>
 <h2>最近成绩</h2>${p.history.map((r,i)=>b(esc(r.date)+'　'+(r.stage|| (r.mode==='exam'?'模拟考':'专项训练'))+'　'+r.score+' 分','result:'+i,'option')).join('')}`
}
function downloadFile(name,data,mime){
 const anchor=document.createElement('a');anchor.href=URL.createObjectURL(new Blob([data],{type:mime}));anchor.download=name;anchor.click();setTimeout(()=>URL.revokeObjectURL(anchor.href),2000)
}

function validProgress(data){
 const fail=()=>{throw Error('存档格式不完整或与本题库不兼容，原进度已保留。')};
 if(data?.app!=='arc-coach-v2')fail();
 const s=data.progress;
 const id=v=>typeof v==='string'&&Object.hasOwn(db,v);
 const uint=n=>Number.isSafeInteger(n)&&n>=0;
 const list=a=>Array.isArray(a)&&a.every(id);
 if(s?.guide&&(!Number.isInteger(s.guide.pos)||!COURSE[s.guide.pos]||!['steps','passed'].every(k=>s.guide[k]&&Object.getPrototypeOf(s.guide[k])===Object.prototype)))fail();
 if(s?.guide){
  const courseEntry=id=>COURSE.find(q=>q.id===id);
  for(const [name,step] of Object.entries(s.guide.steps))if(!uint(step)||!courseEntry(name)?.steps[step])fail();
  for(const [name,time] of Object.entries(s.guide.passed))if(!uint(time)||!courseEntry(name))fail()
 }
 if(!s||!['stars','learn','log','verified'].every(k=>s[k]&&Object.getPrototypeOf(s[k])===Object.prototype)||!['xp','done','coins','streak'].every(k=>uint(s[k]))||!list(s.wrong)||!list(s.fav)||!Array.isArray(s.history)||s.history.length>30)fail();
 for(let [k,v] of Object.entries(s.stars))if(!stages.some(x=>x.k===k)||![1,2,3].includes(v))fail();
 for(let [k,v] of Object.entries(s.log))if(!chapters.includes(+k)||!uint(v.yes)||!uint(v.total)||v.yes>v.total)fail();
 for(let [k,v] of Object.entries(s.learn))if(!id(k)||!uint(v.due)||!uint(v.chain)||!uint(v.attempts))fail();
 for(let [k,v] of Object.entries(s.verified))if(!id(k)||typeof v.passed!=='boolean'||!Array.isArray(v.diff))fail();
 for(const r of [...s.history,...(s.run?[s.run]:[])]){
  if(!['stage','exam','drill'].includes(r.mode)||!Array.isArray(r.list)||!r.list.length||r.list.length>BANK.length||!uint(r.i)||!uint(r.end))fail();
  if(r.stage!=null&&!stages.some(x=>x.k===r.stage))fail();
  if(r===s.run?r.i>=r.list.length:(!uint(r.score)||r.score>100||typeof r.date!=='string'))fail();
  for(const a of r.list){
   if(!id(a.id)||!Array.isArray(a.opts)||!Array.isArray(a.pick)||![...a.opts,...a.pick].every(v=>typeof v==='string'))fail();
   if(a.inspect&&(!Array.isArray(a.inspect.diff)||!a.inspect.diff.every(v=>typeof v==='string')))fail();
   delete a.pending;
  }
 }
 return s
}
document.addEventListener('change',async e=>{
 if(e.target.id==='labChapter'||e.target.id==='labStatus')$('#labList').innerHTML=labList();
 if(e.target.id!=='savedFile'||!e.target.files[0])return;
 try{
  let file=e.target.files[0];if(file.size>4500000)throw Error('文件过大，请选择游戏导出的 JSON 存档。');
  const snapshot=validProgress(JSON.parse(await file.text()));
  if(!confirm('将恢复 '+snapshot.xp+' XP 的存档并替换当前进度。确认吗？'))return;
  localStorage.setItem(key,JSON.stringify(snapshot));p=snapshot;go(p.run?'quiz':'home')
 }catch(err){alert(err.message)}
});
document.addEventListener('keydown',e=>{
 if(page!=='quiz'||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 const act=k=>document.querySelector('[data-a="'+k+'"]:not(:disabled)')?.click();
 if(/^[1-9]$/.test(e.key))document.querySelectorAll('[data-a^="pick:"]:not(:disabled)')[+e.key-1]?.click();
 if(e.key==='Enter'&&e.target===document.body)act(p.run.mode==='exam'?'jump:'+(p.run.i+1):p.run.list[p.run.i].ok===undefined?'mark':'next')
});

setInterval(tick,500);
go(location.hash==='#guide'&&!p.run?.end?'guide':p.run?'quiz':'home');
