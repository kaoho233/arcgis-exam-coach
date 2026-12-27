# coding:utf-8
from __future__ import unicode_literals
import os,sys,tempfile,json,copy,importlib,time
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from grading import *
from solutions import reference
out=tempfile.mkdtemp(prefix='check_',dir=os.path.join(ROOT,'work'))
qs=questions()
result=[]
for qid,q in sorted(qs.items()):
    dest=os.path.join(out,qid)
    os.mkdir(dest)
    empty=check(q,dest)
    assert not empty['passed'] and empty['diff']
    module=importlib.import_module('solutions.'+qid)
    module.solve(dest)
    a.ResetEnvironments()
    full=check(q,dest)
    bad=copy.deepcopy(q)
    first=sorted(bad['check'])[0]
    x=bad['check'][first]
    key=next(k for k in ('count','width','volume','tolerance','sr','kind') if k in x)
    x[key]=-111 if key not in ('sr','kind') else 'BadType'
    wrong=check(bad,dest)
    result.append(dict(id=qid,missing=empty,correct=full,changedExpectation=wrong))
    print(qid,empty['score'],full['score'],wrong['score'],repr(full['diff']))
    json.dump(result,open(os.path.join(ROOT,'tests','verification.json'),'wb'),indent=2,ensure_ascii=True)
assert len(result)>=28 and all(r['correct']['passed'] and not r['changedExpectation']['passed'] for r in result)
# Actual mismatched values under the required file name, with the unmodified rubric
wrongdir=os.path.join(out,'negative')
os.makedirs(wrongdir)
open(os.path.join(wrongdir,'volume.txt'),'wb').write(b'dem, 0, ABOVE, 1, 123, 456, 789')
negative=check(qs['q11'],wrongdir)
assert len(negative['diff'])==3,negative
a.CopyRaster_management(os.path.join(out,'q09','aspect.tif'),os.path.join(wrongdir,'slope.tif'))
negative2=check(qs['q08'],wrongdir)
assert not negative2['passed']
# Reversed pixel order keeps distribution but breaks georeferencing.
rr=a.Raster(os.path.join(out,'q08','slope.tif'))
arr=a.RasterToNumPyArray(rr)
new=os.path.join(out,'reversed')
os.mkdir(new)
inverted=os.path.join(new,'slope.tif')
a.NumPyArrayToRaster(np.ascontiguousarray(arr[:,::-1]),a.Point(rr.extent.XMin,rr.extent.YMin),rr.meanCellWidth,rr.meanCellHeight,rr.noDataValue).save(inverted)
a.DefineProjection_management(inverted,rr.spatialReference)
reverse=check(qs['q08'],new)
assert any('4×4' in msg for msg in reverse['diff']),reverse
json.dump([negative,negative2,reverse],open(os.path.join(ROOT,'tests','wrong_outputs.json'),'wb'),indent=2)
print('ALL PASS')
