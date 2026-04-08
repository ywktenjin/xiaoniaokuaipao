@echo off
cd /d "%~dp0"

echo [1/5] Removing cached node_modules...
git rm -r --cached node_modules

echo [2/5] Removing cached dist...
git rm -r --cached dist

echo [3/5] Adding files...
git add .gitignore
git add .

echo [4/5] Creating commit...
git commit -m "chore: clean repo for deploy"

echo [5/5] Pushing to GitHub...
git push -u origin main

pause
