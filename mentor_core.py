"""Course state for the stand-alone Windows tutor. No network or ArcGIS imports."""
from __future__ import annotations
import json
import os
import re
import uuid
from pathlib import Path
from datetime import datetime

ROOT=Path(__file__).resolve().parent
WORK=ROOT/'workspace'
PY27=Path(r'C:\Python27\ArcGIS10.8\python.exe')
ORDER=('start','layout','q04','q05','q03','q08','q15','q18','q13','q11',
       'q06','q07','q17','q28','q27','q01','q02','q23','q24','q25',
       'q26','q09','q10','q20','q19','q21','q22','q12','q14','q16')
SECTIONS=('今天先练这五课','明天先练这五课','有时间再练')
KINDS={'out':'输出位置','dir':'文件夹','src':'输入位置','gdb':'数据库位置',
       'batch1':'第一批位置','batch2':'第二批位置','script':'脚本位置','clip':'裁剪范围位置',
       'sql':'条件','expr':'条件','pdf':'文件名'}
TAG=re.compile(r'\{([A-Za-z0-9]+)\}')
def load(path,default=None):
    if not path.exists():return default
    try:return json.loads(path.read_text(encoding='utf-8-sig'))
    except (ValueError,OSError):
        if default is None:raise
        return default

def save(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    temp=path.with_name(path.name+'.'+uuid.uuid4().hex[:10]+'.tmp')
    temp.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
    os.replace(temp,path)

def content():
    raw=(ROOT/'game/course.js').read_text(encoding='utf-8-sig')
    courses={row['id']:row for row in json.loads(raw.split('=',1)[1].strip().rstrip(';'))}
    bank={q['id']:q for q in load(ROOT/'questions.json')}
    data={}
    for group in ['basics','gis','raster']:
        part=load(ROOT/'game'/('beginner_'+group+'.json'))
        if set(part)&set(data):raise ValueError('duplicate course')
        data.update(part)
    if set(data)!=set(courses) or set(data)!=set(ORDER):raise ValueError('incomplete lessons')
    for qid,q in data.items():
        q['base']=courses[qid]
        q['question']=bank[{'start':'q01','layout':'p023'}.get(qid,qid)]
        q['number']=ORDER.index(qid)+1
        q['title']=courses[qid]['title']
    return data

def result_name(lesson,group):
    step=lesson['base']['steps'][group]
    if step['file']:return step['file']
    if step['tool']:
        for other in lesson['base']['steps'][group+1:]:
            if other['tool']!=step['tool']:break
            if other['file']:return other['file']
    return ''

def output_list(q):
    f=q['question'].get('check')
    if q['base']['id'] in ('start','layout'):return [q['base']['steps'][-1]['file']]
    return list(f.keys())

class Course:
    def __init__(self,root=WORK):
        self.root=Path(root)
        self.path=self.root/'mentor.json'
        self.rows=content()
        s=load(self.path,{})
        self.s=s if isinstance(s,dict) else {}
        if self.s.get('id') not in ORDER:self.s['id']='start'
        for key in ['positions','passed','solo','recall']:
            if not isinstance(self.s.get(key),dict):self.s[key]={}
        if not re.fullmatch(r'[0-9a-f]{12}',str(self.s.get('trial',''))):self.s['trial']=''
        self.s['shown']=bool(self.s.get('shown'))
    @property
    def id(self):return self.s['id']
    @property
    def lesson(self):return self.rows[self.id]
    @property
    def trial(self):return self.s['trial']
    @property
    def hidden(self):return bool(self.trial and not self.s['shown'])
    @property
    def folder(self):return (self.root/'repeat'/self.trial if self.trial else self.root)/self.id
    @property
    def index(self):
        raw=self.s.get('retry_step',0) if self.trial else self.s['positions'].get(self.id,0)
        return raw if type(raw)==int and 0<=raw<len(self.lesson['steps']) else 0
    @property
    def step(self):return self.lesson['steps'][self.index]
    @property
    def group(self):return self.step[0]
    @property
    def last(self):return self.index==len(self.lesson['steps'])-1
    @property
    def part(self):
        if self.hidden or self.last or self.id in ['start','layout']:return False
        sub=self.lesson['base']['steps'][self.group]
        return self.lesson['steps'][self.index+1][0]!=self.group and sub['file'] in self.lesson['question']['check']
    def persist(self):
        save(self.path,self.s)
    def choose(self,qid,repeat=False):
        if qid not in self.rows:raise ValueError('lesson')
        self.s.update(id=qid,trial=uuid.uuid4().hex[:12] if repeat else '',retry_step=0,shown=False)
        self.persist()
    def move(self,n):
        n=max(0,min(n,len(self.lesson['steps'])-1))
        if self.trial:self.s['retry_step']=n
        else:self.s['positions'][self.id]=n
        self.persist()
    def help(self):
        self.s['shown']=True
        self.persist()
    def finish(self):
        now=datetime.now().isoformat(timespec='seconds')
        self.s['passed'][self.id]=now
        if self.hidden:self.s['solo'][self.id]=now
        self.persist()
    def packet(self,op):
        return {'id':self.id,'op':op,'index':self.group,'trial':self.trial}
    def resolve(self,tag):
        src=ROOT/self.lesson['question']['dataPath']
        f=self.folder
        name=result_name(self.lesson,self.group)
        if self.id in ('q01','q16'):name='lab.gdb'
        if self.id=='q02':name='lab.gdb/CityMosaic'
        if tag=='out' and not name:raise ValueError('No output for '+self.id+str(self.group))
        items={'dir':f,'src':src,'out':f/name,'script':ROOT/'solutions/Clip.py',
               'clip':src.parent/'裁剪范围.shp','gdb':f/'lab.gdb',
               'batch1':src/'1','batch2':src/'2','sql':'"FID" < 10',
               'expr':'Con("acc.tif" > 200, 1)' if self.id=='q18' else 'VALUE > 25',
               'pdf':f/'population.pdf'}
        return str(items[tag])
    def instruction(self):
        _,action,seen,why=self.step
        tokens=TAG.findall(action)
        key=tokens[0] if tokens else ''
        return TAG.sub('',action).strip(),seen,why,key
    def target(self):
        return self.lesson['base']['goal']
    def groups(self):
        return [j for j,step in enumerate(self.lesson['steps']) if j==0 or step[0]!=self.lesson['steps'][j-1][0]]
