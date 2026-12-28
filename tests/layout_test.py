# coding:utf-8
"""Exercise the layout checks in an isolated map with the local ArcMap styles."""
from __future__ import unicode_literals
import os,sys,tempfile
sys.path.insert(0,os.getcwd())
from training_maps import *
base=tempfile.mkdtemp(dir=join(ROOT,'work'))
target=join(base,'layout')
os.makedirs(target)
doc=mp.MapDocument(join(INSTALL,'MapTemplates','Traditional Layouts','LandscapeClassic.mxd'))
df=mp.ListDataFrames(doc)[0]
src=sources('layout')[0]
obj=ar.MakeFeatureLayer_management(src,'TestRegion1').getOutput(0)
mp.AddLayer(df,obj,'BOTTOM')
lyr=mp.ListLayers(doc,'TestRegion1',df)[0]
df.extent=lyr.getExtent()
style=mp.Layer(join(INSTALL,'ArcToolbox','Templates','Layers','StdResidPolygons.lyr'))
mp.UpdateLayer(df,lyr,style,True)
lyr=mp.ListLayers(doc,'TestRegion1',df)[0]
print(lyr.symbologyType)
sym=lyr.symbology
sym.valueField='county_pop'
values=sorted(set(r[0] for r in ar.da.SearchCursor(src,['county_pop']) if r[0] is not None))
sym.classBreakValues=[values[i*(len(values)-1)//7] for i in range(8)]
sym=lyr.symbology
print(sym.valueField,sym.numClasses)
doc.saveACopy(join(target,'lesson.mxd'))
partial=check_basics('layout',base)
print(repr(partial))
assert not partial['passed'] and len(partial['diff'])==1
mp.ExportToPDF(doc,join(target,'population.pdf'),resolution=96)
del lyr,df,doc
result=handle('guide:check:layout:3',base,True)
print(repr(result))
assert result['passed']
print('PASS layout, graduated colors, legend and PDF')
