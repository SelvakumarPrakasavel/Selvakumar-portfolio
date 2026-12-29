@echo off
cd /d "%~dp0"
echo Starting Selvakumar Prakasavel 3D Glass Portfolio...
where python >nul 2>&1
if %errorlevel%==0 (
  python server.py
) else (
  py -3 server.py
)
pause
