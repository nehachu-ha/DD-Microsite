@ECHO OFF
CLS
SETLOCAL ENABLEDELAYEDEXPANSION

ECHO ===============================================================================
ECHO %~nx0
ECHO ===============================================================================

ECHO.
CALL ./tools/node/set-version.cmd _previousVersion
IF %ERRORLEVEL% NEQ 0 (
    ECHO Set up node version failed

    ECHO.
    ECHO Press any key to exit...
    PAUSE > NUL
    EXIT /B %ERRORLEVEL%
)

SET _currentDir=%~dp0&&SET _currentDir=!_currentDir:~0,-1!

ECHO:
ECHO Starting development server...
ECHO:
ECHO %_currentDir%^>npm run start-development-server
ECHO:
CALL npm run start-development-server

ECHO.
CALL ./tools/node/restore-version.cmd %_previousVersion%
IF %ERRORLEVEL% NEQ 0 (
    ECHO Node version has not been restored. Run following command: nvm use %_previousVersion%

    ECHO.
    ECHO Press any key to exit...
    PAUSE > NUL
    EXIT /B %ERRORLEVEL%
)

ECHO:
ECHO Press any key to exit...
PAUSE>NUL
