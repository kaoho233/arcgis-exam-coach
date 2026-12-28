# coding:utf-8
from __future__ import unicode_literals
import json,os
ROOT=os.path.dirname(os.path.abspath(__file__))
def lesson(qid,index):
    raw=open(os.path.join(ROOT,'game','course.js'),'rb').read().decode('utf8')
    rows=json.loads(raw.split('=',1)[1].strip().rstrip(';'))
    row=next(x for x in rows if x['id']==qid)
    if index<0 or index>=len(row['steps']):raise ValueError('step')
    return row['steps'][index]
def save_step(qid,index,test=False):
    from coach import save
    save(os.path.join(ROOT,'work','test-step.json' if test else 'active-step.json'),dict(id=qid,index=index))
def current(document=None):
    active=json.load(open(os.path.join(ROOT,'work','active-step.json'),'rb'))
    item=lesson(active['id'],active['index'])
    path=os.path.join(ROOT,'workspace',active['id'],'lesson.mxd')
    if document is not None and os.path.normcase(os.path.abspath(document))!=os.path.normcase(path):
        raise ValueError('Wrong lesson map')
    return item
def toolbox(root,tool):
    labels={'sa':'Spatial Analyst','analysis':'Analysis','management':'Data Management',
            'conversion':'Conversion','3d':'3D Analyst','stats':'Spatial Statistics'}
    name,alias=tool.rsplit('_',1)
    return os.path.join(root,'ArcToolbox','Toolboxes',labels[alias]+' Tools.tbx'),name
