@echo off
set MVN_PATH="C:\Program Files\JetBrains\IntelliJ IDEA 2026.1.3\plugins\maven\lib\maven3\bin\mvn.cmd"

if exist %MVN_PATH% (
    echo Using IntelliJ Maven binary...
    %MVN_PATH% clean spring-boot:run
) else (
    echo Running system mvn...
    mvn clean spring-boot:run
)
