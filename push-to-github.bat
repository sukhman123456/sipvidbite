@echo off
title Push SIP VID BITE to GitHub
echo ========================================================
echo   Uploading / Pushing SIP VID BITE Project to GitHub
echo   Target: https://github.com/sukhman123456/sipvidbite
echo ========================================================
echo.

echo [1/4] Staging all project files...
git add .

echo [2/4] Creating commit...
git commit -m "Complete SIP VID BITE project files, custom images, and styles"

echo [3/4] Configuring remote repository...
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/sukhman123456/sipvidbite.git

echo [4/4] Pushing to GitHub...
git push -u origin main

echo.
echo ========================================================
echo   Done! All files pushed to GitHub successfully.
echo   Visit: https://github.com/sukhman123456/sipvidbite
echo ========================================================
pause
