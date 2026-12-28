"""Non-GUI checks for all teaching cards and closed-book attempts."""
from pathlib import Path
import os,sys,tempfile
sys.path.insert(0,os.getcwd())
from mentor_core import *

root=Path(tempfile.mkdtemp(dir=ROOT/'work'))
c=Course(root)
assert c.id=='start' and c.index==0 and not c.hidden
count,big,partial=0,0,0
for qid in ORDER:
    c.choose(qid)
    q=c.lesson
    groups=[]
    assert q['purpose'] and q['remember']
    for j,row in enumerate(q['steps']):
        c.s['positions'][qid]=j
        assert len(row)==4 and all(row[1:]) and len(TAG.findall(row[1]))<=1
        act,seen,why,key=c.instruction()
        assert len(act)>1 and '{' not in act and '{' not in seen+why,(qid,j,row)
        assert 0<=c.group<len(q['base']['steps'])
        if key:
            assert key in KINDS
            value=c.resolve(key)
            if key in ('src','script','batch1','batch2','clip'):
                if not Path(value).exists():assert '.gdb\\' in value,value
            if key in ('out','dir','gdb'):assert Path(value).is_relative_to(root/qid)
        groups.append(c.group)
        count+=1
        partial+=int(c.part)
    assert sorted(groups)==groups
    assert set(groups)==set(range(len(q['base']['steps'])))
    big+=len(set(groups))
    assert c.last and output_list(q)
    c.move(2)
    assert Course(root).index==2
    c.choose(qid,True)
    first=c.folder
    assert c.hidden and c.index==0 and first.parent.parent.name=='repeat'
    c.help()
    c.finish()
    assert qid not in c.s['solo']
    c.choose(qid,True)
    assert c.hidden and first!=c.folder
    c.finish()
    assert qid in Course(root).s['solo']
    c.choose(qid)
    assert c.index==2 and not c.hidden
assert len(c.s['solo'])==30 and big==87 and partial==9
print('PASS',len(ORDER),'courses',count,'microsteps',big,'sections',partial,'partial checks, save/restore, assisted vs independent')
