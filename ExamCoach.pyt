# coding:utf-8
import os,subprocess,sys,arcpy
ROOT=os.path.dirname(os.path.abspath(__file__))
class Toolbox(object):
    def __init__(self):
        self.label=u'\u4e0a\u673a\u8003\u8bd5\u6559\u7ec3'
        self.alias='examcoach'
        self.tools=[OpenCoach,CheckOutput,Guide]
class OpenCoach(object):
    def __init__(self):
        self.label=u'01 \u62bd\u9898\u4e0e\u6a21\u62df\u8003'
        self.description=u'\u6253\u5f00\u672c\u673a\u8ba1\u65f6\u3001\u63d0\u793a\u548c\u5224\u5206\u9762\u677f\u3002'
        self.canRunInBackground=False
    def getParameterInfo(self):return []
    def execute(self,parameters,messages):
        subprocess.Popen([r'C:\Python27\ArcGIS10.8\pythonw.exe',os.path.join(ROOT,'panel.py')],cwd=ROOT)
        messages.addMessage(u'\u5df2\u542f\u52a8\u8003\u8bd5\u6559\u7ec3\uff0c\u8bf7\u5207\u6362\u5230\u6d4f\u89c8\u5668\u3002')
class CheckOutput(object):
    def __init__(self):
        self.label=u'02 \u5355\u72ec\u68c0\u67e5\u7ec3\u4e60\u6210\u679c'
        self.description=u'\u68c0\u67e5 workspace \u4e0b\u6307\u5b9a\u9898\u76ee\u7684\u56fa\u5b9a\u8f93\u51fa\u76ee\u5f55\u3002\u8ba1\u65f6\u548c\u6218\u7ee9\u8bf7\u4f7f\u7528\u9762\u677f\u3002'
        self.canRunInBackground=False
    def getParameterInfo(self):
        import json
        t=arcpy.Parameter(displayName=u'\u5b9e\u64cd\u9898\u7f16\u53f7',name='question',datatype='GPString',parameterType='Required',direction='Input')
        t.filter.type='ValueList'
        t.filter.list=sorted(q['id'] for q in json.load(open(os.path.join(ROOT,'questions.json'),'rb')) if q.get('check'))
        t.value='q01'
        return [t]
    def execute(self,parameters,messages):
        sys.path.insert(0,ROOT)
        try:
            import grading
            extent=arcpy.env.extent
            try:
                arcpy.env.extent=None
                r=grading.check(grading.questions()[parameters[0].valueAsText])
            finally:arcpy.env.extent=extent
            messages.addMessage((u'\u901a\u8fc7' if r['passed'] else u'\u672a\u901a\u8fc7')+u' %d / 100'%r['score'])
            for v in r['diff']:messages.addWarningMessage(v)
        finally:sys.path.pop(0)
class Guide(OpenCoach):
    def __init__(self):
        self.label=u'03 ArcMap \u5b9e\u673a\u5e26\u7ec3'
        self.description=u'\u542f\u52a8\u6309\u6b65\u9aa4\u8bb2\u89e3\u7684\u5730\u56fe\u5b9e\u64cd\u8bfe\u7a0b\u3002'
        self.canRunInBackground=False
    def execute(self,parameters,messages):
        subprocess.Popen([r'C:\Python27\ArcGIS10.8\pythonw.exe',os.path.join(ROOT,'panel.py'),'--guide'],cwd=ROOT)
        messages.addMessage(u'\u8bf7\u5728\u8bfe\u7a0b\u4e2d\u6253\u5f00\u672c\u8282\u5730\u56fe\u3002')
