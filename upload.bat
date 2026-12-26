@echo off
setlocal
where git >nul 2>nul || (echo Git is not installed. Get it from https://git-scm.com/download/win then run this file again. & pause & exit /b 1)
set "SRC=%~dp0."
set "TMPD=%TEMP%\mk-upload-%RANDOM%"
git clone https://github.com/Alexander19958/Medevirl-IQL-Beta-1.git "%TMPD%" || goto fail
robocopy "%SRC%" "%TMPD%" /E /XD node_modules dist .git >nul
if errorlevel 8 goto fail
cd /d "%TMPD%" || goto fail
git config user.name >nul || git config user.name "Alexander19958"
git config user.email >nul || git config user.email "Alexander19958@users.noreply.github.com"
git add -A
git diff --cached --quiet && (echo Nothing new to upload. & pause & exit /b 0)
git commit -m "Update game" || goto fail
git push origin HEAD:main || goto fail
echo.
echo DONE. Wait 2 minutes, then open https://alexander19958.github.io/Medevirl-IQL-Beta-1/
pause
exit /b 0
:fail
echo.
echo FAILED. Take a screenshot of this window.
pause
exit /b 1
