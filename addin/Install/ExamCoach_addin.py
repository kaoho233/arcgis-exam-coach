# coding:utf-8
import os,subprocess
import pythonaddins
ROOT=r'E:\deepseek-harness\default-workspace\exam_coach'
class CoachButton(object):
    def __init__(self):
        self.enabled=True
        self.checked=False
    def onClick(self):
        try:
            subprocess.Popen([r'C:\Python27\ArcGIS10.8\pythonw.exe',os.path.join(ROOT,'panel.py')],cwd=ROOT)
        except Exception:
            pythonaddins.MessageBox(u'请确认考试教练目录和 Python 2.7 路径。',u'上机考试教练',0)
class GuideButton(CoachButton):
    def onClick(self):
        subprocess.Popen([r'C:\Python27\ArcGIS10.8\pythonw.exe',os.path.join(ROOT,'panel.py'),'--guide'],cwd=ROOT)

class StepButton(CoachButton):
    def onClick(self):
        import sys,arcpy
        sys.path.insert(0,ROOT)
        try:
            import course_link
            doc=arcpy.mapping.MapDocument('CURRENT')
            file_path=doc.filePath
            del doc
            try:step=course_link.current(file_path)
            except ValueError:
                pythonaddins.MessageBox(u'窗口与当前课程不匹配。请切换到带练页面对应的 lesson.mxd，再点本步工具。',u'上机考试教练',0)
                return
            if not step['tool']:
                pythonaddins.MessageBox(step['action'],step['title'],0)
                return
            path,name=course_link.toolbox(arcpy.GetInstallInfo()['InstallDir'],step['tool'])
            pythonaddins.GPToolDialog(path,name)
        except Exception:
            pythonaddins.MessageBox(u'先在实机带练中打开练习地图，或按本步说明在 ArcMap 搜索工具。',u'上机考试教练',0)
        finally:sys.path.pop(0)
