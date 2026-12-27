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

