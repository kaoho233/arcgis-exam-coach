"""Run the real Tk controls with a temporary progress file and no ArcMap launch."""
import tempfile,runpy,os,sys,tkinter as tk
from pathlib import Path
sys.path.insert(0,os.getcwd())
from mentor_core import *
Tutor=runpy.run_path(str(ROOT/'mentor_ui.pyw'))['Tutor']
c=Course(Path(tempfile.mkdtemp(dir=ROOT/'work')))
root=tk.Tk()
root.withdraw()
a=Tutor(root,c,testing=True)
root.attributes('-topmost',False)
root.geometry('405x760+120+50')
root.attributes('-alpha',0)
root.deiconify()
root.update()
def go():
    a.open()
    a.result({'path':'lesson.mxd'})
    root.update()
def buttons(p):
    return sum(([w] if isinstance(w,tk.Button) else buttons(w) for w in p.winfo_children()),[])
def click(label):
    matches=[w for w in buttons(root) if label in w.cget('text')]
    assert len(matches)==1,(label,[(x.cget('text')) for x in buttons(root)])
    matches[0].invoke()
    root.update()
try:
    go()
    assert c.index==0
    click('做好了')
    assert c.index==1
    click('上一步')
    assert c.index==0
    click('我没找到')
    assert a.page=='help'
    click('回到刚才')
    click('选课')
    click('考前回想')
    click('说完了')
    click('再想下一步')
    click('回到地图')
    click('自己做')
    click('开新地图')
    assert a.busy=='open' and c.hidden
    a.result({'path':'lesson.mxd'})
    click('检查结果')
    assert a.busy=='check'
    a.result({'passed':False,'diff':['没有找到成果']})
    click('给我提示')
    click('打开讲解')
    assert not c.hidden
    a.jump(len(c.lesson['steps'])-1)
    click('检查结果')
    a.result({'passed':True})
    assert a.page=='passed' and c.id not in c.s['solo']
    click('下一课')
    assert c.id=='layout'
    a.result({'path':'lesson.mxd'})
    click('自己做')
    click('开新地图')
    a.result({'path':'lesson.mxd'})
    click('检查结果')
    a.result({'passed':True})
    assert c.id in c.s['solo']
    print('PASS controls, help, previous, next, review, assisted, solo, next course',flush=True)
    total=0
    for k in ORDER:
        c.choose(k)
        go()
        for j in ([0,len(c.lesson['steps'])-1] if '--quick' in sys.argv else range(len(c.lesson['steps']))):
            c.s['positions'][k]=j
            a.learn()
            root.update_idletasks()
            assert a.body.winfo_reqheight()>0 and a.footer.winfo_height()>20
            assert a.footer.winfo_reqwidth()<=420,(k,j,a.footer.winfo_reqwidth())
            total+=1
        a.jump(0)
        a.ask('check')
        a.result({'passed':False,'diff':['未找到文件']})
        click('带我回到')
    print('PASS Tk rendered',total,'cards plus all correction screens')
finally:a.close()
