@echo off
echo Building React app for Netlify deployment...
echo.

REM Build the React app
call npm run build

REM Clear the netlify-deploy folder
if exist netlify-deploy rmdir /s /q netlify-deploy

REM Create new netlify-deploy folder
mkdir netlify-deploy

REM Copy build files to netlify-deploy
xcopy build netlify-deploy /E /I /Y

REM Copy netlify.toml
copy netlify.toml netlify-deploy\

echo.
echo ✅ Netlify deployment folder ready!
echo 📁 Location: netlify-deploy\
echo 🚀 You can now drag and drop this folder to Netlify
echo.
pause
