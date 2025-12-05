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
SET _contentDir="..\PCG.CMS.Web\wwwroot\content"

ECHO:
ECHO Building web application...
ECHO:
ECHO %_currentDir%^>npm run build-web-application
ECHO:
CALL npm run build-web-application

IF %ERRORLEVEL% EQU 0 (
    IF NOT EXIST "%_currentDir%\%_contentDir%" (
        ECHO:
        ECHO Creating the target directory...
        MKDIR "%_currentDir%\%_contentDir%"
    )

    ECHO:
    ECHO Cleaning up the target directory...

    FOR /D %%D IN (%_currentDir%\%_contentDir%\*) DO (
        ECHO ^> deleting folder: %_contentDir%\%%~nD
        RMDIR /S /Q "%%~fD"
    )

    FOR %%F IN (%_currentDir%\%_contentDir%\*.*) DO (
        ECHO ^> deleting file: %_contentDir%\%%~nxF
        DEL /F /Q "%%~fF"
    )

    ECHO:
    ECHO Delivering compiled frontend content...
    %SystemRoot%\System32\XCOPY "%_currentDir%\dist\content" "%_currentDir%\%_contentDir%" /E /F /H /R /Y
)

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
