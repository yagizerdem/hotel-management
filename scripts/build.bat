@echo off
rem Builds every app and package in the monorepo with turbo.
setlocal

cd /d "%~dp0.."

call npx turbo run build
exit /b %ERRORLEVEL%
