import subprocess,os,sys,json,time
from pathlib import Path
sys.path.insert(0,os.getcwd())
from mentor_core import *
proc=subprocess.Popen([str(PY27),'-u','mentor_worker.py','--test'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=open('work/mentor_err.txt','wb'))
def run(op,key='start',index=0,trial=''):
    proc.stdin.write((json.dumps(dict(op=op,id=key,index=index,trial=trial))+'\n').encode())
    proc.stdin.flush()
    while True:
        v=proc.stdout.readline()
        if not v:raise RuntimeError('worker stopped')
        if v.startswith(b'@mentor '):return json.loads(v[8:])
try:
    a=run('open')
    print(a,flush=True)
    assert a['layers']==['Blocks']
    assert not run('check')['passed']
    b=run('open','start',0,'ab12cd123456')
    assert b['path']!=a['path']
    assert not run('check','start',0,'ab12cd123456')['passed']
    assert 'error' in run('open','start',0,'../../')
    assert 'error' in run('open','bad')
    a=run('open','q11',1)
    assert a['layers']==['dem']
    import shutil
    shutil.copy(ROOT/'work/baseline/q11/volume.txt',Path(a['path']).parent/'volume.txt')
    assert run('part','q11',1)['passed']
    assert run('check','q11',2)['passed']
    assert not run('check','q11',2,'ab12cd123456')['passed']
    print('PASS worker, repeat isolation, invalid requests, actual partial and final ArcPy check')
finally:
    proc.stdin.close()
    proc.wait(timeout=60)
