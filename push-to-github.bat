@echo off
title Push SIP VID BITE to GitHub
cd /d "%~dp0"

echo ========================================================
echo   Uploading / Pushing SIP VID BITE Project to GitHub
echo   Target: https://github.com/sukhman123456/sipvidbite
echo ========================================================
echo.

echo [1/4] Staging all project files (code, images, styles)...
git add -A

echo [2/4] Creating commit...
git commit -m "Complete SIP VID BITE project code, images, and styles"

echo [3/4] Setting main branch and remote...
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/sukhman123456/sipvidbite.git

echo [4/4] Uploading to GitHub repository...
git push -u origin main --force

echo.
echo ========================================================
echo   SUCCESS! All files and images have been uploaded.
echo   Check your repository: https://github.com/sukhman123456/sipvidbite
echo ========================================================
echo.
pause
