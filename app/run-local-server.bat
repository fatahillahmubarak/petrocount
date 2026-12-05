@echo off
title Petrocount (local server)
cd /d "%~dp0"
set PORT=8080
set URL=http://localhost:%PORT%/Petrocount.html
set PY=
where py >NUL 2>NUL && set PY=py
if not defined PY where python >NUL 2>NUL && set PY=python
if not defined PY (
  echo Python was not found. Install Python from python.org, then run this file again.
  pause
  exit /b 1
)
echo Petrocount runs at %URL%
echo Keep this window open while you install or update the app. Close it to stop the server.
start "" %URL%
%PY% -m http.server %PORT% --bind 127.0.0.1
