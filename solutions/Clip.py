# coding:utf-8
import arcpy,os
src,mask,out=[arcpy.GetParameterAsText(i) for i in range(3)]
base=os.path.normcase(os.path.realpath(os.path.join(os.path.dirname(__file__),'..','workspace')))
dest=os.path.normcase(os.path.realpath(out))
if not dest.startswith(base+os.sep) or dest.startswith(os.path.join(base,'data')+os.sep):
    raise ValueError('Use a new output GDB in workspace/q16')
arcpy.env.workspace=src
arcpy.env.overwriteOutput=False
for fc in arcpy.ListFeatureClasses():
    arcpy.AddMessage(fc)
    arcpy.Clip_analysis(os.path.join(src,fc),mask,os.path.join(out,fc))

