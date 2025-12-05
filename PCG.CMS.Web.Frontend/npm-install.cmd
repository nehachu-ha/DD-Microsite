@ECHO OFF
CLS
SETLOCAL ENABLEDELAYEDEXPANSION

ECHO ===============================================================================
ECHO %~nx0
ECHO ===============================================================================


ECHO:
ECHO Installing packages...
ECHO:
ECHO %_currentDir%^>npm install
ECHO:
CALL npm install

ECHO:
ECHO Press any key to exit...
PAUSE>NUL
