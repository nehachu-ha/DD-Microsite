@ECHO OFF
SETLOCAL ENABLEDELAYEDEXPANSION

ECHO ===============================================================================
ECHO %~nx0
ECHO ===============================================================================

ECHO.
ECHO Prepearing node version...

FOR /F %%A IN ('nvm current') DO SET _currentVersion=%%A
IF %ERRORLEVEL% NEQ 0 EXIT /B %ERRORLEVEL%

FOR /F "tokens=1" %%A IN (tools/node/node-version) DO SET _requiredVersion=%%A
IF %ERRORLEVEL% NEQ 0 EXIT /B %ERRORLEVEL%

ECHO.
nvm install %_requiredVersion%
IF %ERRORLEVEL% NEQ 0 EXIT /B %ERRORLEVEL%

:: Workaround: git-hook won't find npm if we won't enable nvm
nvm on > NUL
IF %ERRORLEVEL% NEQ 0 EXIT /B %ERRORLEVEL%

nvm use %_requiredVersion%
IF %ERRORLEVEL% NEQ 0 EXIT /B %ERRORLEVEL%

ECHO.
ECHO Previous node version: %_currentVersion%

:: Following string has to be one line command
ENDLOCAL & SET %1=%_currentVersion% & GOTO :EOF
