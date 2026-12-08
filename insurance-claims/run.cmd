@echo off
mvn clean package
if errorlevel 1 exit /b %errorlevel%
mvn exec:java -Dexec.mainClass=ru.etu.insurance.Main
