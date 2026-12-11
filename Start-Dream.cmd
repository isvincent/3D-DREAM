@echo off
setlocal
cd /d "%~dp0"
set "DREAM_NODE="
for /f "delims=" %%N in ('where node 2^>nul') do if not defined DREAM_NODE set "DREAM_NODE=%%N"
if not defined DREAM_NODE for /f "usebackq delims=" %%D in (`powershell -NoProfile -Command "(Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*')[0].InstallLocation"`) do if exist "%%D\dependencies\node\bin\node.exe" set "DREAM_NODE=%%D\dependencies\node\bin\node.exe"
if not defined DREAM_NODE for /d %%D in ("C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.*") do if exist "%%~fD\dependencies\node\bin\node.exe" set "DREAM_NODE=%%~fD\dependencies\node\bin\node.exe"
if not defined DREAM_NODE (
 echo Node.js 22 or newer is needed. Please install Node.js, then run this file again.
 pause
 exit /b 1
)
start "" "http://127.0.0.1:4173/"
echo I Have a Dream - English Classroom (RWD + PWA)
echo Keep this window open while using the local website.
"%DREAM_NODE%" serve.mjs
pause

