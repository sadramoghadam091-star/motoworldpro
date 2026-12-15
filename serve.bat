@echo off
cd /d "%~dp0"
echo MotoWorldPro server: http://%COMPUTERNAME%:8080  (Ctrl+C to stop)
python -m http.server 8080 --bind 0.0.0.0
