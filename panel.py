# coding:utf-8
import sys,os,json,time,traceback,uuid
from BaseHTTPServer import BaseHTTPRequestHandler,HTTPServer
import urllib2
from coach import Coach,ROOT,join
PORT=49718
origin='http://127.0.0.1:%d'%PORT
where=join(ROOT,'work','panel-url.txt')
class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def send(self,data,mime='application/json'):
        self.send_response(200)
        if self.bridge_request():self.send_header('Access-Control-Allow-Origin','null')
        self.send_header('Content-Type',mime+'; charset=utf-8')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Length',str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def valid(self):
        return self.headers.get('Host')==origin[7:] and self.path==secret
    def do_GET(self):
        if not self.valid():return self.send_error(404)
        self.server.touch=time.time()
        self.send(open(join(ROOT,'panel.html'),'rb').read().replace(b'/*CSS*/',open(join(ROOT,'game','style.css'),'rb').read()),'text/html')
    def bridge_request(self):
        return self.headers.get('Host')==origin[7:] and self.path==bridge and self.headers.get('Origin')=='null'
    def do_OPTIONS(self):
        if not self.bridge_request():return self.send_error(403)
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin','null')
        self.send_header('Access-Control-Allow-Methods','POST')
        self.send_header('Access-Control-Allow-Private-Network','true')
        self.send_header('Content-Length','0')
        self.end_headers()
    def do_POST(self):
        if self.bridge_request():
            raw=self.headers.get('content-length','')
            if not raw.isdigit() or not 0<int(raw)<65:return self.send_error(400)
            qid=self.rfile.read(int(raw))
            if qid not in coach.qs:return self.send_error(404)
            self.server.touch=time.time()
            try:
                if coach.state['run'] and coach.state['run']['exam']:
                    res={'error':u'请先完成教练中的实操模拟考。'}
                else:
                    from grading import check
                    res=check(coach.qs[qid],join(coach.base,qid))
            except Exception:
                with open(join(ROOT,'work','panel-error.log'),'ab') as f:traceback.print_exc(file=f)
                res={'error':u'ArcPy 加载失败，请检查许可和 work/panel-error.log。'}
            self.send(json.dumps(res))
            return
        if not self.valid() or self.headers.get('Origin')!=origin or self.headers.get('Content-Type')!='application/json':return self.send_error(403)
        length=int(self.headers.get('content-length','0'))
        if length>1024:return self.send_error(400)
        self.server.touch=time.time()
        try:
            req=json.loads(self.rfile.read(length))
            cmd=req.get('cmd')
            if cmd=='quit':self.server.done=True
            data=coach.act(cmd,req.get('id'))
        except Exception:
            with open(join(ROOT,'work','panel-error.log'),'ab') as f:traceback.print_exc(file=f)
            data={'error':u'操作失败，请刷新面板或查看 work/panel-error.log'}
        self.send(json.dumps(data))
def main():
    global secret,coach,bridge
    test='--test' in sys.argv
    try:s=HTTPServer(('127.0.0.1',PORT),Handler)
    except IOError:
        url=open(where).read().strip()
        if url.startswith(origin+'/') and not test:
            urllib2.build_opener(urllib2.ProxyHandler({})).open(url,timeout=4).close()
            os.startfile(url)
            return
        raise
    secret='/'+uuid.uuid4().hex
    bridge='/practice-'+uuid.uuid4().hex
    if test:
        import tempfile,shutil
        coach=Coach(tempfile.mkdtemp(dir=join(ROOT,'work')))
        os.mkdir(join(coach.base,'q11'))
        shutil.copy(join(ROOT,'work','baseline','q11','volume.txt'),join(coach.base,'q11','volume.txt'))
    else:coach=Coach()
    s.touch=time.time()
    s.done=False
    s.timeout=1
    with open(where,'w') as f:f.write(origin+secret)
    info=join(ROOT,'game','session.js')
    with open(info,'wb') as f:f.write('window.arcSession='+json.dumps(bridge)+';')
    if not test:os.startfile(origin+secret)
    try:
        while not s.done and time.time()-s.touch<5400:
            s.handle_request()
            coach.expire()
    finally:
        with open(info,'wb') as f:f.write('window.arcSession=null;')
        s.server_close()
if __name__=='__main__':
    if sys.executable.lower().endswith('pythonw.exe'):
        sys.stdout=sys.stderr=open(join(ROOT,'work','panel-runtime.log'),'ab')
    try:main()
    except Exception:
        with open(join(ROOT,'work','panel-error.log'),'ab') as f:traceback.print_exc(file=f)
        if '--test' in sys.argv:raise
        import ctypes
        ctypes.windll.user32.MessageBoxW(0,u'请检查 49718 端口及 work/panel-error.log',u'考试教练',0)
