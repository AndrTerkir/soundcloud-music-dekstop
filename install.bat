@echo off
echo ==================================
echo SoundCloud Desktop Installer
echo ==================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo + Node.js detected
node -v
echo.

echo Installing dependencies...
call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo + Installation complete!
    echo.
    echo ==================================
    echo IMPORTANT: API Setup Required
    echo ==================================
    echo.
    echo 1. SoundCloud API:
    echo    - Register at https://soundcloud.com/you/apps
    echo    - Get your Client ID
    echo    - Open renderer.js and replace YOUR_SOUNDCLOUD_CLIENT_ID
    echo.
    echo 2. Discord RPC:
    echo    - Create app at https://discord.com/developers/applications
    echo    - Get your Application ID
    echo    - Open main.js and replace YOUR_DISCORD_CLIENT_ID
    echo.
    echo ==================================
    echo Running the Application
    echo ==================================
    echo.
    echo To start in development mode:
    echo   npm start
    echo.
    echo To build the application:
    echo   npm run build-win
    echo.
) else (
    echo.
    echo X Installation failed!
    echo Try running 'npm install' manually
)

pause
