# -*- coding: utf-8 -*-
"""A single, always-on-top window for at-desk ArcMap practice."""
from __future__ import annotations
import ctypes
import os
import queue
import subprocess
import sys
import time
import tkinter as tk
from tkinter import messagebox
from pathlib import Path
from mentor_core import Course,ROOT,WORK,ORDER,SECTIONS,KINDS,TAG,save,output_list
from mentor_windows import TITLE,area,place_map,existing_window,Bridge,NextShortcut,Speaker

NAV='#103746'
MINT='#88f3d5'
GREEN='#006e60'
INK='#132f41'
LIGHT='#f2f6f7'
SOFT='#e2f5ef'
GRAY='#435f70'
WHITE='#ffffff'
AMBER='#903d19'
WARN='#ffeedc'

class Tutor:
    def __init__(self,root,course,testing=False):
        self.root=root
        self.c=course
        self.test=testing
        self.speak=Speaker()
        self.bridge=Bridge()
        self.keys=None if testing else NextShortcut()
        self.busy=''
        self.page='learn'
        self.pid=0
        self.ready=False
        self.side='right'
        self.last_focus=None
        self.audio=None
        self.speech=''
        self.closed=False
        self.map_wait=None
        self.root.title('分步带练测试' if testing else TITLE)
        self.root.configure(bg=LIGHT)
        self.root.protocol('WM_DELETE_WINDOW',self.close)
        self.root.bind('<MouseWheel>',self.wheel)
        self.root.bind('<Escape>',self.back)
        self.root.bind('<Return>',self.enter)

        self.root.attributes('-topmost',True)
        self.root.resizable(True,True)
        x,y,w,h=area()
        self.scale=max(.94,min(self.root.winfo_fpixels('1i')/96,1.6,w/1220,h/736))
        self.width=min(self.px(405),max(342,int(w*.38)))
        self.width=min(self.width,w-50)
        self.root.minsize(330,min(455,h-80))
        self.position()
        self.top=tk.Frame(root,bg=NAV)
        self.top.pack(fill='x')
        self.footer=tk.Frame(root,bg=WHITE)
        self.footer.pack(side='bottom',fill='x')
        self.canvas=tk.Canvas(root,bg=LIGHT,highlightthickness=0,bd=0)
        self.canvas.pack(fill='both',expand=True)
        self.body=tk.Frame(self.canvas,bg=LIGHT)
        self.inner=self.canvas.create_window(0,0,window=self.body,anchor='nw')
        self.canvas.bind('<Configure>',self.resize)
        self.body.bind('<Configure>',self.fit)
        self.wrappers=[]
        if not testing:self.root.after(90,self.poll)
    def px(self,n):return round(n*self.scale)
    def font(self,n,bold=False):return ('Microsoft YaHei UI',-self.px(n),'bold' if bold else 'normal')
    def position(self):
        x,y,w,h=area()
        width=self.width
        a=x+w-width-7 if self.side=='right' else x+7
        self.root.geometry('%dx%d%+d%+d'%(width,min(h-self.px(54),self.px(830)),a,y+self.px(5)))
    def map_position(self):
        x,y,w,h=area()
        width=self.width
        return (x if self.side=='right' else x+width+14,y,max(530,w-width-12),h)
    def swap(self):
        self.side='left' if self.side=='right' else 'right'
        self.position()
        if self.pid:place_map(self.pid,*self.map_position())
    def resize(self,e):
        self.canvas.itemconfigure(self.inner,width=e.width)
        for label,pad in self.wrappers:label.configure(wraplength=max(150,e.width-self.px(pad)))
    def fit(self,e):
        self.canvas.configure(scrollregion=self.canvas.bbox('all'))
    def wheel(self,e):
        if self.body.winfo_height()>self.canvas.winfo_height():
            self.canvas.yview_scroll(-int(e.delta/120)*3,'units')
    def enter(self,e):
        if e.widget.winfo_class()=='Button':
            e.widget.invoke()
            return 'break'
        if self.page=='learn' and not self.busy and not self.c.hidden and not self.c.last:self.advance()
    def back(self,e=None):
        if self.page in ('help','menu','retry','fold','recall','hint'):self.learn()
    def frame(self,p,bg=None,x=0,y=0,**kw):
        f=tk.Frame(p,bg=bg or p['bg'])
        f.pack(fill='x',padx=self.px(x),pady=self.px(y),**kw)
        return f
    def label(self,p,text,size=15,fg=INK,bold=False,x=0,y=0,pad=68,**kw):
        wrap=max(150,(self.canvas.winfo_width() if self.canvas.winfo_width()>100 else self.width)-self.px(pad))
        w=tk.Label(p,text=text,font=self.font(size,bold),anchor='w',justify='left',bg=p['bg'],
                   fg=fg,wraplength=wrap,bd=0,highlightthickness=0,**kw)
        w.pack(fill='x',padx=self.px(x),pady=self.px(y))
        self.wrappers.append((w,pad))
        return w
    def button(self,p,t,cmd,style='plain',side=None,grow=False,size=15,py=8,px=9):
        bg,fg={'hot':(GREEN,WHITE),'nav':(NAV,WHITE),'lite':(SOFT,GREEN),
               'plain':('#eaf0f2',INK),'flat':(p['bg'],GREEN),'list':(WHITE,INK)}[style]
        b=tk.Button(p,text=t,command=cmd,font=self.font(size,style in ('hot','lite')),
                    bg=bg,fg=fg,activebackground=MINT,activeforeground=NAV,
                    relief='flat',bd=0,highlightthickness=0,cursor='hand2',anchor='w' if style=='list' else 'center',
                    padx=self.px(px),pady=self.px(py))
        if side:b.pack(side=side,fill='x' if grow else 'none',expand=grow,padx=self.px(2))
        else:b.pack(fill='x',pady=self.px(2))
        return b
    def card(self,title,content,tone=WHITE,big=False):
        f=self.frame(self.body,tone,14,5)
        color=AMBER if tone==WARN else (GREEN if tone==SOFT else GRAY)
        self.label(f,title,14,color,True,x=13,y=7)
        self.label(f,content,20 if big else 16,INK,big,x=13)
        tk.Frame(f,bg=tone,height=self.px(11)).pack()
        return f
    def clear(self,page,subtitle=None):
        self.page=page
        self.speech=''
        self.speak.stop()
        self.audio=None
        self.wrappers=[]
        for p in (self.top,self.body,self.footer):
            for child in p.winfo_children():child.destroy()
        c=self.c
        self.canvas.yview_moveto(0)
        f=self.frame(self.top,x=10,y=6)
        title=subtitle or ('自己做' if c.hidden else '跟我做')
        tk.Label(f,text='  '+title,bg=NAV,fg=MINT,font=self.font(15,True)).pack(side='left')
        if not self.busy:self.button(f,'选课',self.menu,'nav','right',size=14,py=5)
        self.button(f,'换边',self.swap,'nav','right',size=14,py=5)
        self.label(self.top,('%02d   '%c.lesson['number'])+c.lesson['title'],18,WHITE,True,x=15,y=3,pad=35)
        line=self.frame(self.top,'#235261',x=0,y=5)
        prog=tk.Frame(line,bg=MINT,height=self.px(4))
        prog.place(x=0,y=0,relwidth=1 if c.hidden else (c.index+1)/len(c.lesson['steps']),relheight=1)
        line.configure(height=self.px(4))
        if self.keys:
            self.keys.enabled=not self.busy and self.page=='learn' and not c.last and not c.hidden and self.ready
    def actions(self,next_label,next_fn,back=None,backtext='上一步',note=''):
        f=self.frame(self.footer,x=11,y=7)
        if back:self.button(f,backtext,back,'plain','left',size=15,py=11)
        self.button(f,next_label,next_fn,'hot','left',True,size=17,py=10)
        if note:self.label(self.footer,note,13,GRAY,x=15,y=4,pad=34)
    def listen(self):
        def say():
            if self.speak.process and self.speak.process.poll() is None:
                self.speak.stop()
                self.audio.configure(text='读给我听')
                return
            try:
                p=self.speak.read(self.speech)
                self.audio.configure(text='停止朗读')
                def check():
                    if not self.audio or self.speak.process is not p:return
                    if p.poll() is None:self.root.after(300,check)
                    else:self.audio.configure(text='读给我听' if p.returncode==0 else '语音不可用')
                self.root.after(300,check)
            except OSError:self.audio.configure(text='语音不可用')
        return say
    def copy(self,p,key,value):
        def put():
            self.root.clipboard_clear()
            self.root.clipboard_append(value)
            b.config(text='已复制。到输入框按 Ctrl + V')
        sample=value if key in ('sql','expr') else Path(value).name
        if len(sample)>24:sample=sample[:21]+'…'
        b=self.button(p,'复制'+KINDS[key]+'   '+sample,put,'lite',size=14)
    def focus(self):
        if self.test or not self.ready or self.c.trial:return
        key=(self.c.id,self.c.group)
        if self.last_focus!=key:
            save(ROOT/'work/active-step.json',dict(id=self.c.id,index=self.c.group))
            self.last_focus=key
    def diagram(self):
        """Small orientation sketches. ArcMap itself stays visible next to the guide."""
        c=self.c
        layout=c.id=='layout' and c.group>=2
        blocks=c.id=='start' and c.index in (0,1,2,3,4,5,21,22)
        if not layout and not blocks:return
        if self.canvas.winfo_height()<self.px(460):return
        p=self.frame(self.body,WHITE,14,4)
        self.label(p,'示意图    '+('五样东西都放进纸里' if layout else '左边找名字，右边看地图'),13,GRAY,True,x=13,y=6)
        g=tk.Canvas(p,bg=WHITE,height=self.px(112 if layout else 94),highlightthickness=0)
        g.pack(fill='x',padx=self.px(11))
        def paint(e):
            g.delete('all')
            ratio=e.width/340
            def points(coords):return [v*ratio if i%2==0 else self.px(v) for i,v in enumerate(coords)]
            def txt(x,y,s,size=13,color=INK):
                g.create_text(*points([x,y]),text=s,font=self.font(size,True),fill=color)
            def box(coords,color,border=''):
                g.create_rectangle(*points(coords),fill=color,outline=border)
            box([2,1,337,103 if layout else 85],'#f6fafb','#c7dce1')
            if blocks:
                txt(68,17,'内容列表',13,GRAY)
                box([9,34,130,68],SOFT,GREEN)
                box([18,44,32,58],WHITE,GREEN)
                g.create_line(*points([20,51,24,55,31,45]),fill=GREEN,width=self.px(2))
                txt(79,51,'Blocks',15,GREEN)
                box([139,2,336,84],'#e3ebed')
                for i in range(5):
                    for j in range(3):
                        box([144+i*38,6+j*26,178+i*38,27+j*26],'#accdc8',WHITE)
            else:
                txt(168,15,'区县人口总量分布图',13)
                for i,pts in enumerate([[50,39,101,25,132,52,80,70],[101,25,187,30,165,66,132,52],
                      [80,70,132,52,165,66,111,93],[165,66,187,30,222,62,184,87]]):
                    g.create_polygon(*points(pts),fill=['#a8e1d7','#38a794','#72c7b8','#007366'][i],outline=WHITE)
                txt(307,17,'北',12)
                g.create_line(*points([307,50,307,27]),width=2,arrow='last',fill=INK)
                txt(262,43,'图例',12)
                for n,color in enumerate(['#c3ece2','#73cfbb','#188570']):
                    box([237+17*n,56,253+17*n,66],color)
                txt(261,80,'少 → 多',11,GRAY)
                g.create_line(*points([14,83,14,89,65,89,65,83]),width=2,fill=INK)
                txt(39,73,'比例尺',11)
        g.bind('<Configure>',paint)
    def learn(self,msg=''):
        c=self.c
        self.clear('learn')
        if not self.ready and not self.test:
            self.card('先把地图打开','打开后，小窗会告诉你第一步。',WARN)
            self.actions('打开地图',self.open)
            return
        if c.hidden:
            self.solo()
            return
        self.focus()
        act,seen,why,key=c.instruction()
        intro=c.lesson['purpose']
        if c.index==0:self.label(self.body,intro,16,GRAY,False,x=17,y=10,pad=37)
        else:self.label(self.body,c.lesson['base']['steps'][c.group]['title'],14,GREEN,True,x=16,y=8,pad=34)
        f=self.card('现在做    %d / %d'%(c.index+1,len(c.lesson['steps'])),act,WHITE,True)
        if key:self.copy(f,key,c.resolve(key))
        self.diagram()
        self.card('做对了会看到',seen,SOFT)
        self.card('为什么这样做',why)
        if msg:self.label(self.body,msg,15,GREEN,True,x=17,y=5,pad=40)
        self.speech=(intro if not c.index else '')+' 现在做。'+act+' 做对了会看到。'+seen+' 为什么。'+why
        if not c.last:
            preview=TAG.sub('',c.lesson['steps'][c.index+1][1]).strip()
            if any(w in act+seen for w in ('菜单','右键','点「插入」','点「数据」','弹出一列','下拉','一列选项','子菜单')):
                self.label(self.body,'菜单还开着时    '+preview,14,GRAY,x=17,y=6,pad=38)
        if c.part:
            f=self.frame(self.body,x=14)
            self.button(f,'先检查这一步',lambda:self.ask('part'),'lite',size=15)
        f=self.frame(self.footer,x=9,y=3)
        self.audio=self.button(f,'读给我听',self.listen(),'flat','left',True,size=14,py=6,px=4)
        self.button(f,'我没找到',self.help,'flat','left',True,size=14,py=6,px=4)
        self.button(f,'自己做',self.retry,'flat','left',True,size=14,py=6,px=4)
        self.actions('检查结果' if c.last else '做好了，下一步',self.advance,
                     self.previous if c.index else None,note='检查保存的文件。' if c.last else '菜单打开时，按 F8 看下一步。')
    def advance(self):
        if self.busy:return
        if self.c.last or self.c.hidden:self.ask('check')
        else:
            self.c.move(self.c.index+1)
            self.learn()
    def previous(self):
        self.c.move(self.c.index-1)
        self.learn()
    def help(self):
        self.clear('help','慢一点')
        c=self.c
        data=c.lesson['base']['steps'][c.group]
        self.card('这一步在做什么',data['action'],SOFT)
        self.card('菜单不见了','点小窗后，菜单可能收起来。回上一步，再打开菜单。按键盘上排的 F8 看下一步。')
        self.card('小窍门','右键是按鼠标右边一下。双击是快速按左边两下。工具运行后没看到新图层，就从「目录」把成果拖到地图上。')
        f=self.frame(self.body,x=14)
        self.copy(f,'dir',c.resolve('dir'))
        self.copy(f,'src',c.resolve('src'))
        self.button(f,'把本课地图叫回来',self.open,'lite')
        self.button(f,'从本课第一步重看',lambda:self.jump(0),'plain')
        self.actions('回到刚才那步',self.learn)
    def jump(self,j):
        self.c.move(j)
        self.learn()
    def menu(self):
        if self.busy:return
        self.clear('menu','选一节课')
        c=self.c
        self.label(self.body,'累计通过 %d 节     独立通过 %d 节'%(len(c.s['passed']),len(c.s['solo'])),15,GREEN,True,x=14,y=8)
        f=self.frame(self.body,x=12)
        self.button(f,'打开游戏与模拟考',self.open_game,'lite')
        for i,qid in enumerate(ORDER):
            if i in (0,5,10):
                self.label(self.body,SECTIONS[(0,5,10).index(i)],15,GRAY,True,x=14,y=8)
            meta='独立' if qid in c.s['solo'] else ('通过' if qid in c.s['passed'] else '')
            f=self.frame(self.body,x=12)
            self.button(f,('%02d  '%(i+1))+c.rows[qid]['title']+'  '+meta,lambda q=qid:self.select(q),'list',size=15)
        self.actions('回到当前练习',self.learn,lambda:self.recall(0),'考前回想',note='滚动看全部 30 节。换课前请先保存并关闭旧地图。')
    def open_game(self):
        if self.test:return
        from mentor_core import PY27
        subprocess.Popen([str(PY27.with_name('pythonw.exe')),str(ROOT/'panel.py'),'--guide'],cwd=ROOT)
        self.root.iconify()
    def select(self,qid,trial=False):
        self.c.choose(qid,trial)
        self.open()
    def retry(self):
        self.clear('retry','闭卷再做一次')
        self.card('准备好了吗','按 Ctrl + S 保存现在的地图。保存后可以关掉这张地图，保留小窗。',SOFT,True)
        self.card('接下来','我会开一份新地图，只给题目。旧成果会保留。做完再检查。')
        self.card('卡住怎么办','随时点「给我提示」回到讲解。这一次会记为跟练。')
        self.actions('开新地图，自己做',lambda:self.select(self.c.id,True),self.learn,'返回')
    def solo(self):
        c=self.c
        task={'start':'请把 Blocks 里 FID 从 0 到 9 的街区单独保存，保持原坐标系。',
              'layout':'按 county_pop 的人口数做七级分级色彩图，使用自然间断点。加标题、图例、比例尺、指北针，保存地图并导出 PDF。'}.get(
                  c.id,c.lesson['question']['prompt'].split('输出到 workspace/')[0])
        self.card('只看题目，试着自己做',task,WHITE,True)
        self.card('要交的文件','、'.join(output_list(c.lesson)),SOFT)
        f=self.frame(self.body,x=14)
        self.copy(f,'dir',c.resolve('dir'))
        self.copy(f,'src',c.resolve('src'))
        if c.id=='q16':self.copy(f,'script',c.resolve('script'))
        self.speech=task
        self.audio=self.button(f,'读题目',self.listen(),'flat')
        self.actions('检查结果',self.advance,self.hint,'给我提示',note='请用这次的新文件夹。旧练习不计分。')
    def hint(self):
        self.clear('hint','需要提示')
        self.card('要看讲解吗','打开讲解后，继续在这张地图上练。这一次只记为跟练。',SOFT)
        self.actions('打开讲解',self.show_hint,self.learn,'再想想')
    def show_hint(self):
        self.c.help()
        self.learn()
    def recall(self,i,show=False):
        self.clear('recall','考前回想')
        c=self.c
        ix=c.groups()
        group=c.lesson['base']['steps'][i]
        self.card('先大声说一遍','第 %d 步做什么？'%(i+1) if i==0 else '刚做完「%s」。接下来做什么？'%c.lesson['base']['steps'][i-1]['title'],WHITE,True)
        self.label(self.body,c.lesson['purpose'],16,GRAY,x=16,y=7,pad=38)
        if show:
            self.card(group['title'],group['action'],SOFT)
            self.speech=group['action']
            self.audio=self.button(self.frame(self.body,x=14),'读给我听',self.listen(),'flat')
            if i+1==len(ix):
                self.card('最后连起来说',c.lesson['remember'])
                self.actions('换新图，自己做',self.retry,self.learn,'回到地图')
            else:self.actions('再想下一步',lambda:self.recall(i+1),self.learn,'回到地图')
        else:self.actions('说完了，看答案',lambda:self.recall(i,True),self.learn,'回到地图')
    def open(self):
        self.ready=False
        self.pid=0
        self.last_focus=None
        if self.keys:self.keys.pid=0
        self.ask('open')
    def ask(self,op):
        if self.busy:return
        self.busy=op
        self.clear('busy','正在打开地图' if op=='open' else '正在检查')
        if op=='open':
            self.card('这节课能做什么',self.c.lesson['purpose'],WHITE,True)
            self.card('等地图出现','电脑正在打开 ArcMap。第一次可能要等一分钟，不用重复点。',SOFT)
            self.label(self.body,'若 ArcMap 在前面弹出坐标系提示，请保留原坐标系。',14,GRAY,x=17,y=8)
        else:self.card('稍等一下','我在读取你保存的文件。检查不会改动成果。',SOFT,True)
        if not self.test:self.bridge.send(self.c.packet(op))
    def poll(self):
        if self.closed:return
        try:
            while not self.bridge.results.empty():self.result(self.bridge.results.get_nowait())
            if self.keys:
                while not self.keys.events.empty():
                    if self.keys.events.get_nowait()==self.pid and self.keys.enabled:self.advance()
        except queue.Empty:pass
        finally:self.root.after(100,self.poll)
    def result(self,r):
        op=self.busy
        self.busy=''
        if 'error' in r:
            self.clear('error','再试一次')
            self.card('这次没有完成',r['error'],WARN)
            self.actions('再试一次',lambda:self.ask(op),self.menu if op=='open' else self.learn,'选其他课' if op=='open' else '回到练习')
            return
        if op=='open':
            self.pid=r.get('pid',0)
            self.ready=True
            if self.keys:self.keys.pid=self.pid
            if self.pid:
                self.map_wait=time.monotonic()
                self.arrange(self.pid)
            self.learn()
        elif r['passed'] and op=='check':
            self.c.finish()
            self.passed()
        elif r['passed']:self.learn('这一步的文件已经做对了，可以继续。')
        else:self.missing(r['diff'])
    def arrange(self,pid):
        if self.closed or self.pid!=pid:return
        if place_map(pid,*self.map_position()):
            self.root.lift()
            return
        if time.monotonic()-self.map_wait<85:
            self.root.after(750,lambda:self.arrange(pid))
        elif self.page=='learn':
            self.card('没看到 ArcMap？','看一下任务栏有没有待确认的对话框。也可以点「我没找到」再叫回地图。',WARN)
    def missing(self,diff):
        c=self.c
        diff=diff or ['还没找到符合要求的文件。']
        self.clear('missing','还差一步')
        self.card('先改这一处',diff[0][:210] if diff else '还没找到正确的文件。',WARN,True)
        f=self.frame(self.body,x=14)
        self.copy(f,'dir',c.resolve('dir'))
        if len(diff)>1:self.label(f,'还有 %d 处，改好这处再检查。'%(len(diff)-1),15,GRAY,y=7)
        if not c.hidden:
            target=0
            for j,r in enumerate(c.lesson['base']['steps']):
                if diff and r['file'] and r['file'] in diff[0]:target=j
            if c.id=='start':target=2 if any(s in diff[0] for s in ('实际','位置')) else 3
            if c.id=='layout':target=3 if 'pdf' in diff[0].lower() else (2 if '图例' in diff[0] else 0)
            self.card('回到这里看一看',c.lesson['base']['steps'][target]['title'],SOFT)
            self.button(self.frame(self.body,x=14),'带我回到这一步',lambda:self.jump(c.groups()[target]),'lite')
        else:self.button(self.frame(self.body,x=14),'给我提示',self.hint,'lite')
        self.actions('再检查一次',self.advance if c.last or c.hidden else lambda:self.ask('part'),self.learn,'回到练习')
    def passed(self):
        c=self.c
        self.clear('passed','独立完成' if c.hidden else '跟练完成')
        self.card('检查通过','文件做对了。'+('这次没看提示。' if c.hidden else '现在把下面这句话念一遍。'),SOFT,True)
        self.card('记住这句话',c.lesson['remember'],WHITE,True)
        self.speech=c.lesson['remember']
        f=self.frame(self.body,x=14)
        self.audio=self.button(f,'读给我听',self.listen(),'flat')
        self.button(f,'遮住答案，考考我',lambda:self.recall(0),'lite')
        self.label(f,'先按 Ctrl + S 保存，可以关闭旧地图。小窗留着。',15,GRAY,y=9)
        i=ORDER.index(c.id)
        nxt=(lambda:self.select(ORDER[i+1])) if i+1<len(ORDER) else self.menu
        if not c.hidden:self.actions('试试自己做',self.retry,nxt,'下一课' if i+1<len(ORDER) else '选课')
        else:self.actions('下一课' if i+1<len(ORDER) else '选课',nxt,self.retry,'再做一次')
    def close(self):
        self.closed=True
        if self.keys:self.keys.stop=True
        self.speak.stop()
        self.bridge.close()
        self.root.destroy()

def main():
    os.chdir(ROOT)
    if existing_window():return
    root=tk.Tk()
    root.withdraw()
    try:
        tutor=Tutor(root,Course())
        def report(kind,value,tb):
            import traceback
            with (ROOT/'work/mentor-runtime.log').open('a',encoding='utf-8') as out:
                traceback.print_exception(kind,value,tb,file=out)
            messagebox.showerror('一步一步','这一步没有完成。请关闭小窗再打开，地图上的修改请先保存。',parent=root)
        root.report_callback_exception=report
        root.deiconify()
        root.after(50,tutor.open)
        root.mainloop()
    except Exception:
        import traceback
        with (ROOT/'work/mentor-runtime.log').open('a',encoding='utf-8') as out:
            traceback.print_exc(file=out)
        messagebox.showerror('启动带练','请确认目录内的游戏课程文件齐全。详细记录保存在 work/mentor-runtime.log。')
        raise
if __name__=='__main__':main()
