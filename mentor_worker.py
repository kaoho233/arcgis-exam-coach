# coding:utf-8
"""ArcGIS Desktop 10.8 worker, run with 32-bit Python 2.7 through a private pipe."""
from __future__ import unicode_literals
import json,os,re,sys,traceback
from os.path import join,dirname,abspath
ROOT=dirname(abspath(__file__))
sys.path.insert(0,ROOT)
TEST='--test' in sys.argv
def send(payload):
    sys.stdout.write(b'@mentor '+json.dumps(payload,ensure_ascii=True).encode('ascii')+b'\n')
    sys.stdout.flush()

def perform(q,base):
    from course_link import lesson
    from training_maps import open_map,handle,INSTALL
    qid=q['id']
    i=int(q['index'])
    lesson(qid,i)
    trial=q.get('trial','')
    if trial:
        if not re.match(r'^[a-f0-9]{12}\Z',trial):raise ValueError('bad attempt')
        base=join(base,'repeat',trial)
    if q['op']=='open':
        result=open_map(qid,base,True)
        result['exe']=join(INSTALL,'bin','ArcMap.exe')
        return result
    if q['op'] in ('check','part'):
        return handle('guide:%s:%s:%s'%(q['op'],qid,i),base,TEST)
    raise ValueError('bad operation')

def main():
    if TEST:
        import tempfile
        base=tempfile.mkdtemp(prefix='mentor_',dir=join(ROOT,'work'))
    else:base=join(ROOT,'workspace')
    while True:
        line=sys.stdin.readline()
        if not line:break
        try:
            req=json.loads(line)
            result=perform(req,base)
            send(result)
        except Exception:
            traceback.print_exc()
            send(dict(error='读不到这张地图或成果。请检查练习副本是否齐全，再试一次。'))
if __name__=='__main__':main()
