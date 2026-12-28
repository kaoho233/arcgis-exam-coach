'use strict';
// One curriculum for the standalone game, the Python bridge and the ArcMap toolbar.
const lead = {
 busy:false, status:'', filter:0, feedback:null,
 toolPath(q,step){
  const names={
   Project_management:db.q03.tool,Slope_sa:db.q08.tool,
   CreateMosaicDataset_management:db.q02.tool,
   AddRastersToMosaicDataset_management:'数据管理工具 → 栅格 → 镶嵌数据集 → 添加栅格至镶嵌数据集',
   BuildBoundary_management:'数据管理工具 → 栅格 → 镶嵌数据集 → 构建边界',
   CalculateStatistics_management:'数据管理工具 → 栅格 → 栅格属性 → 计算统计数据',
   ExportTopologyErrors_management:'数据管理工具 → 拓扑 → 导出拓扑错误',
   Fill_sa:'Spatial Analyst 工具 → 水文分析 → 填洼',
   FlowAccumulation_sa:'Spatial Analyst 工具 → 水文分析 → 流量',
   RasterCalculator_sa:'Spatial Analyst 工具 → 地图代数 → 栅格计算器',
   StreamLink_sa:'Spatial Analyst 工具 → 水文分析 → 河流链接',
   Watershed_sa:'Spatial Analyst 工具 → 水文分析 → 分水岭',
   TinRaster_3d:'3D Analyst 工具 → 转换 → 由 TIN 转出 → TIN 转栅格'
  };
  return names[step.tool]||db[q.id]?.tool?.replaceAll('→',' → ')
 },
 state(){
  if(!p.guide||!Number.isInteger(p.guide.pos)||!COURSE[p.guide.pos]||!p.guide.steps||!p.guide.passed)p.guide={pos:0,steps:{},passed:{}};
  return p.guide
 },
 current(){return COURSE[this.state().pos]},
 index(){
  const s=this.state().steps[this.current().id];
  return Number.isInteger(s)&&s>=0&&s<this.current().steps.length?s:0
 },
 day(){return this.filter||1+Math.floor(this.state().pos/15)},
 done(){return COURSE.filter(q=>this.state().passed[q.id]).length},
 path(v){return inputPath({dataPath:v})},
 input(){
  const id=this.current().id;
  return inputPath(db[id==='start'?'q01':id==='layout'?'p023':id])
 },
 dir(){return this.path('workspace/'+this.current().id+'/')},
 pathRow(title,value){
  return '<div class="location"><b>'+title+'</b><code>'+esc(value)+'</code><button data-copy="'+esc(value)+'">复制</button></div>'
 },
 btn(t,k,c='',disabled=false){return '<button class="'+c+'" data-guide="'+k+'" '+(disabled||this.busy?'disabled':'')+'>'+t+'</button>'},
 render(){
  let g=this.state(),q=this.current(),i=this.index(),s=q.steps[i],n=q.steps.length,last=i===n-1,day=this.day(),done=this.done(),label=s.tool?.split('_')[0];
  const src=this.input(),folder=this.dir(),b=this.btn.bind(this);
  const same=label&&s.tool===q.steps[i-1]?.tool,more=label&&s.tool===q.steps[i+1]?.tool;
  let file=s.file;
  for(let j=i+1;!file&&label&&q.steps[j]?.tool===s.tool;j++)file=q.steps[j].file;
  if(file&&['q01','q16'].includes(q.id))file='lab.gdb';
  const needsFolder=['q01','q02','q16'].includes(q.id)&&!i;
  const linked=p.run?.list[p.run.i]?.id===q.id;
  return `<section class="course">
  <div class="row courseTop"><div><small>ArcMap 10.8　 /　两天实机带练</small><h2>${done} / ${COURSE.length} 节已验收</h2></div>
  <div class="flex compact">${b('第一天 · 基础与矢量','d1',day===1?'sel':'')}${b('第二天 · 栅格与三维','d2',day===2?'sel':'')}</div></div>
  ${bar(done,COURSE.length)}
  <div class="classroom"><aside><small>${day===1?'01 — 15　基础、制图与统计':'16 — 30　栅格、三维与建模'}</small>
  <div class="routeList">${COURSE.map((x,j)=>Math.floor(j/15)+1===day?b('<em>'+(g.passed[x.id]?'✓':cap(j+1))+'</em><span>'+esc(x.title)+'</span>','to'+j,j===g.pos?'now':''):'').join('')}</div></aside>
  <div class="lesson"><div class="lessonHead"><small>第 ${cap(g.pos+1)} 节　 /　第 ${q.chapter} 章　 /　${q.id} ${g.passed[q.id]?' · 已验收':''}</small><h1>${esc(q.title)}</h1><p>${esc(q.goal)}</p>
  ${b('打开本节 ArcMap 地图 ↗','open','launch')}<small class="launchTip">首次打开会载入练习副本，已有地图会保留修改。</small></div>
  <div class="lessonBody">
  ${this.status?'<div class="launchMsg" role="status">'+esc(this.status)+'</div>':''}
  <div class="track">${q.steps.map((x,j)=>b((j+1)+' '+esc(x.title),'step'+j,j===i?'sel':'')).join('')}</div>
  <div class="lineTitle"><b>${cap(i+1)} / ${cap(n)}</b><h2>${esc(s.title)}</h2></div>
  <p class="doThis">${esc(s.action)}</p>
  ${label?`<div class="toolHint"><b>ArcToolbox → ${esc(this.toolPath(q,s))}</b><br><strong>${label.replace(/([a-z])([A-Z])/g,'$1 $2')}</strong>　${same?'继续填写刚才的窗口，无需再打开。':'可在「窗口 → 搜索」查找，或点教练工具条「打开本步工具」。'}${more?'先别点确定，下一步还要设置参数。':''}</div>`:''}
  <div class="teach"><div><b>为什么这么做</b><span>${esc(s.why)}</span></div><div><b>屏幕上应该看到</b><span>${esc(s.expect)}</span></div></div>
  ${needsFolder?this.pathRow('交付目录',folder):''}
  ${file?this.pathRow(q.id==='q02'?'本步输入':'输出位置',folder+file.replaceAll('/','\\')):''}
  ${q.id==='q16'&&i===1?this.pathRow('脚本',this.path('solutions/Clip.py')):''}
  ${q.id==='q14'||q.id==='q16'||q.id==='q02'?this.pathRow('输入',src):''}
  <details class="paths"><summary>数据、目录与打开方法</summary>
  ${this.pathRow('输入副本',src)}${this.pathRow('交付目录',folder)}
  <p>双击「开始实机带练.bat」启动本机服务。按 Ctrl+S 可保存本节地图。点上方按钮后切换到 ArcMap，在「窗口 → 搜索」里找工具。建议用 Win + ← 和 Win + → 把地图和讲解并排。</p>
  <p>切换课程前先保存地图并关闭上一份练习文档。打开现有地图不会重置文件，重做前请先归档旧成果。</p></details>
  <div id="guideMsg" role="status" aria-live="polite">${this.message()}</div>
  <div class="actions">${b('← 上一步','prev','',i===0)}${s.file&&!last&&db[q.id]&&db[q.id].check[s.file]?b('检查本步成果','part','minor'):''}
  ${last?b('检查整节成果','check','primary'):b('我做完了，下一步 →','next','primary')}
  ${linked?'<button data-a="quiz">回到原题</button>':''}
  ${last&&g.passed[q.id]?b(g.pos===29?'查看学习报告':'进入下一节 →','continue','primary'):''}</div>
  <small class="footnote">下一步只移动讲解。整节检查通过才记入进度。${this.busy?'正在处理，请稍候。':''}</small></div></div></div></section>`
 },
 message(){
  if(this.status)return this.busy?'<div class="note">正在处理，请稍候。</div>':'';
  if(!this.feedback)return '';
  let {passed,diff,part}=this.feedback;
  return passed?'<div class="note ok"><b>✓ '+(part?'本步成果正确，可以继续。':'本节实测通过，进度已保存。')+'</b></div>':'<div class="issues"><b>还差这些操作</b><ul>'+diff.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(db[this.current().id]?'<p>'+esc(db[this.current().id].pitfalls.join(' '))+'</p>':'')+'核对后可再次检查，不扣提示币。</div>'
 },
 async api(op){
  const id=this.current().id,num=this.index(),route=await session();
  if(!/^\/practice-[a-f0-9]{32}$/.test(route||''))throw Error('请双击项目里的「开始实机带练.bat」，然后重试。');
  const response=await fetch('http://127.0.0.1:49718'+route,{method:'POST',body:op==='panel'?'guide:panel':'guide:'+op+':'+id+':'+num,credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(150000)});
  if(!response.ok)throw Error('教练版本不匹配或会话失效，请关闭旧服务并重新启动带练。');
  let data=await response.json();
  if(data.error)throw Error(data.error);
  return data
 },
 redraw(reset=false){
  if(page!=='guide')return;
  go('guide',null,reset);
  const row=$('.routeList .now'),group=$('.routeList');
  if(row&&group){group.scrollTop=Math.max(0,row.offsetTop-group.clientHeight/2);group.scrollLeft=Math.max(0,row.offsetLeft-24)}
 },
 async action(cmd){
  if(this.busy||page!=='guide'||p.run?.end)return;
  let g=this.state(),q=this.current(),i=this.index();
  this.feedback=null;this.status='';
  if(['check','part','open'].includes(cmd)){
   this.busy=true;
   this.status=cmd==='open'?'正在读取 ArcGIS 许可并准备本节地图，首次可能需要几十秒…':'ArcPy 正在读取实际文件并比对结果…';
   this.redraw();
   try{
    const res=await this.api(cmd);
    if(cmd==='open'){
     this.status='已请求启动 ArcMap。'+(res.layers.length?'地图已载入 '+res.layers.join('、')+'。':'本课从空地图开始。')+'若出现未知坐标系提示，保留原定义。';
    }else{
     this.status='';
     if(res.id!==q.id||typeof res.passed!=='boolean')throw Error('请重启最新版带练。');
     this.feedback={...res,part:cmd==='part'};
     if(cmd==='check'){
      if(db[q.id])p.verified[q.id]={passed:res.passed,diff:res.diff,time:new Date().toLocaleString()};
      const a=p.run?.list[p.run.i];
      const linked=a?.id===q.id&&a.ok===undefined&&!p.run.end;
      if(linked){
       a.inspect=p.verified[q.id];
       if(res.passed){grade(a,true);a.pick=['ArcPy 实机带练通过']}
      }
      if(res.passed&&!g.passed[q.id]){
       g.passed[q.id]=Date.now();
       if(db[q.id]){if(!linked)grade({id:q.id,pick:[]},true)}
       else {p.xp+=30;p.done++}
      }
      save()
     }
    }
   }catch(e){this.status=e.name==='TypeError'||e.name==='TimeoutError'||e.message.includes('教练状态')?'教练暂未连接。请双击「开始实机带练.bat」后重试，或检查本地服务是否已关闭。':e.message}
   finally{this.busy=false;this.redraw()}
   return
  }
  if(cmd==='d1'||cmd==='d2'){
   const day=+cmd[1];
   if(day===1+Math.floor(g.pos/15))return;
   const first=(day-1)*15;
   const todo=COURSE.slice(first,first+15).findIndex(x=>!g.passed[x.id]);
   cmd='to'+(first+Math.max(todo,0))
  }
  if(cmd==='continue'&&g.pos===29)return go('report');
  if(cmd.startsWith('to')||cmd==='continue'){
    g.pos=cmd==='continue'?g.pos+1:+cmd.slice(2);this.filter=0;
  }else{
    const n=cmd.startsWith('step')?+cmd.slice(4):i+(cmd==='prev'?-1:1);
    if(n<0||n>=q.steps.length)return;
    g.steps[q.id]=n;
  }
  this.redraw();
  $('.lesson').scrollIntoView({block:'start'});
  this.api('focus').catch(()=>{})
 }
};
document.addEventListener('click',e=>{
 let x=e.target.closest('[data-guide],[data-copy]');
 if(!x)return;
 if(x.dataset.guide)return lead.action(x.dataset.guide);
 navigator.clipboard.writeText(x.dataset.copy).then(()=>x.textContent='已复制').catch(()=>prompt('复制路径',x.dataset.copy))
});
