# coding:utf-8
from __future__ import unicode_literals
import json,os,random,time,uuid,io,ctypes
from os.path import join
ROOT=os.path.dirname(os.path.abspath(__file__))
def load(path,default):
    if not os.path.exists(path):return default
    with io.open(path,encoding='utf-8') as f:return json.load(f)
def save(path,obj):
    tmp=path+'.tmp'
    with io.open(tmp,'w',encoding='utf-8') as f:
        f.write(unicode(json.dumps(obj,ensure_ascii=False,indent=2)))
    if not ctypes.windll.kernel32.MoveFileExW(unicode(tmp),unicode(path),9):raise ctypes.WinError()
class Coach(object):
    def __init__(self,base=join(ROOT,'workspace')):
        self.qs={q['id']:q for q in load(join(ROOT,'questions.json'),[]) if q.get('check')}
        self.base=base
        self.file=join(base,'coach.json')
        self.state=load(self.file,dict(coins=12,attempts=[],reports=[],run=None,last=None))
    def folder(self,r,qid):
        return join(self.base,r['dir'],qid)
    def record(self,r,res):
        qid=r['ids'][len(r['results'])]
        res.update(id=qid,hints=r['hints'],time=time.strftime('%Y-%m-%d %H:%M:%S'),folder=self.folder(r,qid))
        self.state['attempts'].append(res)
        self.state['last']=res
        if res['passed'] or res.get('final') or r['exam']:
            r['results'].append(res)
            r['hints']=0
            if res['passed']:self.state['coins']+=1
            if len(r['results'])==len(r['ids']):
                self.state['run']=None
                if r['exam']:
                    rep=dict(time=res['time'],results=r['results'],score=round(sum(x['score'] for x in r['results'])/float(len(r['ids'])),1))
                    self.state['reports'].append(rep)
                    save(join(self.base,r['dir'],'成绩单.json'),rep)
    def expire(self):
        r=self.state['run']
        if r and time.time()>=r['end']:
            while self.state['run']:
                self.record(r,dict(passed=False,score=0,diff=['超时未提交'],final=True))
            save(self.file,self.state)
            return True
    def act(self,cmd='status',qid=None):
        s=self.state
        if self.expire():cmd='status'
        r=s['run']
        if cmd in ('draw','exam'):
            if r:raise ValueError('active')
            exam=cmd=='exam'
            ids=random.sample(sorted(self.qs),3) if exam else [qid or random.choice(sorted(self.qs))]
            if not all(x in self.qs for x in ids):raise ValueError('id')
            minutes=60 if exam else self.qs[ids[0]]['minutes']
            r=dict(exam=exam,ids=ids,end=time.time()+60*minutes,hints=0,results=[],dir='exam_'+uuid.uuid4().hex[:10] if exam else '')
            for x in ids:
                path=self.folder(r,x)
                if not os.path.isdir(path):os.makedirs(path)
            s.update(run=r,last=None)
        elif r:
            qid=r['ids'][len(r['results'])]
            q=self.qs[qid]
            if cmd=='hint' and s['coins'] and r['hints']<len(q['steps']):
                s['coins']-=1
                r['hints']+=1
            elif cmd=='giveup':
                self.record(r,dict(passed=False,score=0,final=True,diff=['已放弃']))
            elif cmd=='check':
                from grading import check
                self.record(r,check(q,self.folder(r,qid)))
        if cmd!='status':save(self.file,s)
        r=s['run']
        view=dict(coins=s['coins'],reports=s['reports'][-5:],attempts=s['attempts'][-12:],last=s['last'],current=None,items=[(i,q['title']) for i,q in sorted(self.qs.items())])
        if s['last']:
            q=self.qs[s['last']['id']]
            view['review']=q['steps']+[q['explanation']]+q['pitfalls']
        if r:
            i=len(r['results'])
            q=self.qs[r['ids'][i]]
            folder=self.folder(r,q['id'])
            desc=q['prompt'].split('输出到 workspace/')[0]
            view['current']=dict(id=q['id'],task=desc,src=os.path.normpath(join(ROOT,q['dataPath'])),dest=folder,outputs=sorted(q['check']),hints=q['steps'][:r['hints']],end=r['end'],exam=r['exam'],index=i+1)
        return view

