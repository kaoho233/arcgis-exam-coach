@echo off
cd /d "%~dp0"
setlocal
set "PY3=%LocalAppData%\Programs\Python\Python312\pythonw.exe"
if exist "%PY3%" (
  start "" "%PY3%" "%~dp0mentor_ui.pyw"
  exit /b
)
where pythonw.exe >nul 2>&1
if not errorlevel 1 (
  start "" pythonw.exe "%~dp0mentor_ui.pyw"
  exit /b
)
start "" pyw.exe -3 "%~dp0mentor_ui.pyw"
