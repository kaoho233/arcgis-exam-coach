# coding:utf-8
import os,sys,tempfile,traceback
sys.path.insert(0,os.getcwd())
from training_maps import *
base=tempfile.mkdtemp(dir=join(ROOT,'work'))
print(base)
ids=['start','layout']+sorted(q for q in BANK if BANK[q].get('check'))
passed=[]
for q in ids:
 try:
    result=handle('guide:open:%s:0'%q,base,True)
    assert 'path' in result,(q,result)
    path=result['path']
    doc=mp.MapDocument(path)
    ls=mp.ListLayers(doc)
    print(q,[(l.name,l.isBroken) for l in ls])
    assert len(ls)==len(sources(q)) and not mp.ListBrokenDataSources(doc)
    del doc,ls
    if q in ['start','layout']:assert not check_basics(q,base)['passed']
    if q=='start':
        ar.FeatureClassToFeatureClass_conversion(sources(q)[0],join(base,q),'first10.shp','"FID" < 10')
        assert check_basics(q,base)['passed']
        doc=mp.MapDocument(path)
        mp.RemoveLayer(mp.ListDataFrames(doc)[0],mp.ListLayers(doc)[0])
        doc.save()
        del doc
        assert 'error' in handle('guide:open:start:0',base,True)
    passed.append(q)
    print('PASS',q)
 except:traceback.print_exc()
assert len(passed)==30,passed
if '--verify-results' in sys.argv:
    base=join(ROOT,'work','baseline')
    data=json.loads(open(join(ROOT,'game','course.js'),'rb').read().split('=',1)[1].strip().rstrip(';'))
    for item in data:
        q=item['id']
        if q in ('start','layout'):continue
        for i,step in enumerate(item['steps'][:-1]):
            if step['file'] in BANK[q]['check']:
                result=handle('guide:part:%s:%d'%(q,i),base,True)
                assert result['passed'],(q,result)
                print('PART',q,i)
        result=handle('guide:check:%s:%d'%(q,len(item['steps'])-1),base,True)
        assert result['passed'],(q,result)
        print('VERIFIED',q)
