@echo off
cd /d C:\Users\A\codex-write-test
call D:\123\npm.cmd run build
start "flappy-stable" /b D:\123\node.exe C:\Users\A\codex-write-test\server.mjs
echo Stable server started at http://127.0.0.1:4173
