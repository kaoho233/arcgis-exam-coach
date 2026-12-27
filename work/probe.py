# coding:utf-8
import os,json,arcpy as a
root=os.path.abspath(u'workspace/data')
f=open('work/probe.tsv','wb')
def log(*args):
 f.write(('\t'.join([unicode(x) for x in args])+'\n').encode('utf8')); f.flush()
for path,ds,fs in a.da.Walk(root,datatype=['FeatureClass','RasterDataset','NetworkDataset','MosaicDataset','Topology']):
 for name in fs:
  p=os.path.join(path,name)
  try:
   d=a.Describe(p)
   if hasattr(d,'shapeType'): info=[d.shapeType,a.GetCount_management(p)[0],','.join(x.name for x in d.fields)[:160]]
   elif hasattr(d,'width'):info=[d.width,d.height,d.bandCount,d.meanCellWidth]
   else:info=[d.dataType]
   log(os.path.relpath(p,root),d.spatialReference.name,*info)
  except Exception as e:log(p,repr(e))
f.close()
json.dump(a.ListTools(),open('work/tools.json','w'))
