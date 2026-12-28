# coding:utf-8
import os,sys,tempfile,imp,json,time
sys.path.insert(0,os.getcwd())
from coach import *
import arcpy
root=tempfile.mkdtemp(dir=join(ROOT,'work'))
c=Coach(root)
assert c.act('draw','q11')['current']['id']=='q11'
assert c.act('hint')['coins']==11
assert Coach(root).act()['current']['hints']
assert not c.act('check')['last']['passed']
import shutil
shutil.copy(join(ROOT,'work','baseline','q11','volume.txt'),join(root,'q11','volume.txt'))
assert c.act('check')['last']['passed']
assert c.act('exam')['current']['index']==1
assert c.act('giveup')['current']['index']==2
c.state['run']['end']=time.time()-1
assert c.act()['reports'][-1]['score']==0
assert len(c.state['attempts'])==5
print('PASS coach state, hint, retry, exam timeout, JSON')
tbx=join(ROOT,'ExamCoach.pyt')
tb=arcpy.ImportToolbox(tbx,'examcoach')
print(arcpy.ListTools('*_examcoach'))
assert len(arcpy.ListTools('*_examcoach'))==3
m=imp.load_source('exam_tool',tbx)
tools=m.Toolbox().tools
assert len(tools[1]().getParameterInfo()[0].filter.list)==len(c.qs)
print('PASS toolbox parameters')
r=arcpy.CheckOutput_examcoach('q11')
print(repr(r.getMessages()))
assert '0 / 100' in r.getMessages() or '100 / 100' in r.getMessages()

import zipfile,xml.etree.ElementTree as ET,pythonaddins
z=zipfile.ZipFile(join(ROOT,'ExamCoach.esriaddin'))
config=ET.fromstring(z.read('config.xml'))
ns='{http://schemas.esri.com/Desktop/AddIns}'
script=config.find(ns+'AddIn').get('library')
code=z.read('Install/'+script)
assert code==open(join(ROOT,'addin','Install',script),'rb').read()
mod=imp.load_source('coachaddin',join(ROOT,'addin','Install',script))
button=config.find('.//'+ns+'Button')
assert getattr(mod,button.get('class'))().enabled
assert os.path.isfile(join(mod.ROOT,'panel.py'))
print('PASS addin real pythonaddins import, button, path, archive')
import course_link
course=json.loads(open('game/course.js','rb').read().split('=',1)[1].strip().rstrip(';'))
available=set(x.lower() for x in arcpy.ListTools())
for item in course:
    for step in item['steps']:
        t=step['tool']
        if t:
            path,name=course_link.toolbox(arcpy.GetInstallInfo()['InstallDir'],t)
            assert os.path.isfile(path) and t.lower() in available,t
for cmd in config.findall('.//'+ns+'Commands/'+ns+'Button'):
    assert getattr(mod,cmd.get('class'))().enabled
print('PASS all guide tools and toolbar imports')
