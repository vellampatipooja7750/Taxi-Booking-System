@echo off
@REM Maven Wrapper Script
set MVN_BIN="C:\Program Files\JetBrains\IntelliJ IDEA 2026.1.3\plugins\maven\lib\maven3\bin\mvn.cmd"

if exist %MVN_BIN% (
    %MVN_BIN% %*
) else (
    echo Maven is not found in PATH or IntelliJ directory.
    echo Please run the PowerShell command in README/Walkthrough to add Maven to PATH.
    exit /b 1
)
