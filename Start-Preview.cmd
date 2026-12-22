@echo off
pushd "%~dp0"
node serve.mjs
if errorlevel 1 pause
popd
