"""Windows helpers used by the local floating guide. No mouse or keyboard automation."""
import ctypes as C
from ctypes import wintypes as W
import json
import os
import queue
import subprocess as sp
import threading
from pathlib import Path
from mentor_core import ROOT,PY27,WORK,ORDER

USER=C.windll.user32
USER.FindWindowW.restype=W.HWND
USER.GetAncestor.restype=W.HWND
USER.GetWindowThreadProcessId.argtypes=(W.HWND,C.POINTER(W.DWORD))
USER.GetWindowTextW.argtypes=(W.HWND,W.LPWSTR,C.c_int)
USER.SetWindowPos.argtypes=(W.HWND,W.HWND,C.c_int,C.c_int,C.c_int,C.c_int,W.UINT)
WINPS=str(Path(os.environ['SystemRoot'])/'System32/WindowsPowerShell/v1.0/powershell.exe')
HIDE=sp.CREATE_NO_WINDOW
TITLE='ArcMap 一步一步'
def area():
    rect=W.RECT()
    if USER.SystemParametersInfoW(48,0,C.byref(rect),0):
        return rect.left,rect.top,rect.right-rect.left,rect.bottom-rect.top
    return 0,0,USER.GetSystemMetrics(0),USER.GetSystemMetrics(1)

def existing_window():
    h=USER.FindWindowW('TkTopLevel',TITLE)
    if h:
        USER.ShowWindow(h,9)
        USER.SetForegroundWindow(h)
        return True
    return False

def window_for(pid):
    matches=[]
    @C.WINFUNCTYPE(W.BOOL,W.HWND,W.LPARAM)
    def visit(hwnd,param):
        owner=W.DWORD()
        USER.GetWindowThreadProcessId(hwnd,C.byref(owner))
        if owner.value==pid and USER.IsWindowVisible(hwnd):
            text=C.create_unicode_buffer(512)
            USER.GetWindowTextW(hwnd,text,512)
            label=text.value.lower()
            if 'lesson.mxd' in label and 'arcmap' in label:
                matches.append(hwnd)
                return False
        return True
    USER.EnumWindows(visit,0)
    return matches[0] if matches else 0

def previous_map(path):
    # Only match an ArcMap process launched with this exact lesson document.
    script="""$p=Get-CimInstance Win32_Process -Filter "Name = 'ArcMap.exe'" -ErrorAction Stop
    foreach($a in $p){if($a.CommandLine -and $a.CommandLine.Trim().TrimEnd([char]34).EndsWith($env:TUTOR_MXD,[StringComparison]::OrdinalIgnoreCase)){$a.ProcessId}}"""
    try:
        ids=sp.check_output([WINPS,'-NoProfile','-NonInteractive','-Command',script],
              creationflags=HIDE,env=dict(os.environ,TUTOR_MXD=str(path)),timeout=10,stderr=sp.DEVNULL)
        for entry in ids.split():
            if entry.isdigit() and window_for(int(entry)):return int(entry)
    except (OSError,sp.SubprocessError):pass
    return 0

def launch(result):
    path=Path(result['path'])
    pid=previous_map(path)
    if not pid:
        pid=sp.Popen([result['exe'],str(path)],cwd=str(path.parent),stdin=sp.DEVNULL,
                     stdout=sp.DEVNULL,stderr=sp.DEVNULL).pid
    return pid

def place_map(pid,left,top,width,height):
    h=window_for(pid)
    if not h:return False
    if USER.IsIconic(h) or USER.IsZoomed(h):USER.ShowWindowAsync(h,9)
    # Position only this training window. A modal tool dialog can block the UI thread.
    USER.SetWindowPos(h,0,left,top,width,height,0x4000|0x0010|0x0004)
    USER.SetForegroundWindow(h)
    return True

class Speaker:
    # Speech input is Unicode text on a pipe. No lesson text is executed.
    code="""$ErrorActionPreference='Stop'
    Add-Type -AssemblyName System.Speech
    $voice=New-Object System.Speech.Synthesis.SpeechSynthesizer
    $name=($voice.GetInstalledVoices()|Where-Object {$_.Enabled -and $_.VoiceInfo.Culture.Name -eq 'zh-CN'}|Select-Object -First 1).VoiceInfo.Name
    if(!$name){exit 2}
    $voice.SelectVoice($name)
    $voice.Rate=-2
    $line=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::ReadLine()))
    if($env:TUTOR_TEST_SPEECH -eq '1'){
      $stream=New-Object System.IO.MemoryStream
      $voice.SetOutputToWaveStream($stream)
    }
    $voice.Speak($line)
    $voice.Dispose()
    if($stream){if($stream.Length -lt 500){exit 3};$stream.Length}
    """
    def __init__(self):self.process=None
    def stop(self):
        if self.process and self.process.poll() is None:
            try:self.process.terminate()
            except OSError:pass
        self.process=None
    def read(self,value,test=False):
        import base64
        self.stop()
        self.process=sp.Popen([WINPS,'-NoProfile','-NonInteractive','-Command',self.code],
            creationflags=HIDE,stdin=sp.PIPE,stdout=sp.PIPE if test else sp.DEVNULL,stderr=sp.DEVNULL,
            env=dict(os.environ,TUTOR_TEST_SPEECH='1' if test else '0'))
        self.process.stdin.write(base64.b64encode(value.encode('utf-8'))+b'\n')
        self.process.stdin.close()
        return self.process

class Bridge:
    def __init__(self):
        self.proc=None
        self.results=queue.Queue()
        self.closed=False
    def transact(self,packet):
        if not self.proc or self.proc.poll() is not None:
            if not PY27.exists():raise FileNotFoundError(str(PY27))
            with (ROOT/'work/mentor-runtime.log').open('ab') as err:
                self.proc=sp.Popen([str(PY27),'-u',str(ROOT/'mentor_worker.py')],cwd=ROOT,
                    stdin=sp.PIPE,stdout=sp.PIPE,stderr=err,creationflags=HIDE)
        self.proc.stdin.write((json.dumps(packet)+'\n').encode('ascii'))
        self.proc.stdin.flush()
        while True:
            line=self.proc.stdout.readline()
            if not line:raise RuntimeError('No response')
            if line.startswith(b'@mentor '):return json.loads(line[8:])
    def send(self,packet):
        def worker():
            try:
                if packet['op']=='open' and not packet['trial'] and packet['id'] in ORDER:
                    path=WORK/packet['id']/'lesson.mxd'
                    pid=previous_map(path) if path.is_file() else 0
                    if pid and not self.closed:
                        self.results.put({'path':str(path),'pid':pid})
                        return
                response=self.transact(packet)
                if 'path' in response and not self.closed:response['pid']=launch(response)
            except FileNotFoundError:
                response={'error':'找不到 ArcMap 10.8 或它使用的 Python 2.7。请确认安装目录。'}
            except Exception:
                import traceback
                with (ROOT/'work/mentor-runtime.log').open('a',encoding='utf-8') as out:traceback.print_exc(file=out)
                response={'error':'暂时没能连接 ArcMap。请稍等，点下面的「再试一次」。'}
            self.results.put(response)
        threading.Thread(target=worker,daemon=True).start()
    def close(self):
        self.closed=True
        if self.proc and self.proc.poll() is None:
            try:self.proc.stdin.close()
            except OSError:pass

class NextShortcut:
    """F8 only while the active training document or the tutor is in front."""
    def __init__(self):
        self.enabled=False
        self.pid=0
        self.stop=False
        self.available=False
        self.events=queue.Queue()
        threading.Thread(target=self.listen,daemon=True).start()
    def foreground(self):
        pid=W.DWORD()
        USER.GetWindowThreadProcessId(USER.GetForegroundWindow(),C.byref(pid))
        return pid.value in (os.getpid(),self.pid) and self.pid!=0
    def listen(self):
        import time
        msg=W.MSG()
        while not self.stop:
            wanted=self.enabled and self.foreground()
            if wanted and not self.available:
                self.available=bool(USER.RegisterHotKey(None,90,0x4000,0x77))
            if self.available and not wanted:
                USER.UnregisterHotKey(None,90)
                self.available=False
            while USER.PeekMessageW(C.byref(msg),None,0x0312,0x0312,1):
                if msg.wParam==90 and wanted:self.events.put(self.pid)
            time.sleep(.08)
        if self.available:USER.UnregisterHotKey(None,90)
