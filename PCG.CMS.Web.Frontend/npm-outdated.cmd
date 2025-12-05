@ECHO OFF
CLS
SETLOCAL ENABLEDELAYEDEXPANSION

ECHO ===============================================================================
ECHO %~nx0
ECHO ===============================================================================

CALL tools\set-env.cmd

ECHO:
ECHO Checking for outdated packages...
ECHO:
ECHO %_currentDir%^>npm outdated
ECHO:
CALL npm outdated

ECHO:
ECHO Press any key to exit...
PAUSE>NUL
