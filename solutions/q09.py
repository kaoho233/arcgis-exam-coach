# coding:utf-8
from __future__ import absolute_import
import os,sys,tempfile
sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from solutions.reference import ROOT,run
def solve(folder):
    return run('q09',folder)
if __name__=='__main__':
    folder=tempfile.mkdtemp(prefix='q09_',dir=os.path.join(ROOT,'workspace','examples'))
    print(folder)
    print(solve(folder))
