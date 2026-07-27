@echo off
setlocal EnableExtensions

rem RangeClarity B3 unattended documentation chain.
rem This script intentionally performs no stage/commit/push/deploy.

cd /d "%~dp0\..\.."
if errorlevel 1 goto :fail

for /f "delims=" %%G in ('git rev-parse --show-toplevel 2^>nul') do set "GITROOT=%%G"
if not defined GITROOT (
  echo [BLOCKED] Not inside a Git repository.
  exit /b 20
)

for /f "delims=" %%B in ('git branch --show-current 2^>nul') do set "BRANCH=%%B"
if /I not "%BRANCH%"=="landing-mobile-cta-polish" (
  echo [BLOCKED] Expected branch landing-mobile-cta-polish, found %BRANCH%.
  exit /b 21
)

if not exist "RC1_BETA_PRODUCT_CONTRACT.md" (
  echo [BLOCKED] RC1_BETA_PRODUCT_CONTRACT.md is missing from repo root.
  exit /b 22
)

set "LOGDIR=output\beta-proof-sprint\chain-logs"
if not exist "%LOGDIR%" mkdir "%LOGDIR%"

echo Git root: %GITROOT%> "%LOGDIR%\00-repo-lock.txt"
echo Branch: %BRANCH%>> "%LOGDIR%\00-repo-lock.txt"
git status --short >> "%LOGDIR%\00-repo-lock.txt" 2>&1

call :run "prompts\beta-proof-sprint\03b-product-truth-and-journal.md" "01-product-truth-and-journal"
if errorlevel 1 goto :fail

call :run "prompts\beta-proof-sprint\08-ops-sop.md" "02-operations-sop"
if errorlevel 1 goto :fail

call :run "prompts\beta-proof-sprint\04-discord-beta-desk.md" "03-private-beta-desk-blueprint"
if errorlevel 1 goto :fail

call :run "prompts\beta-proof-sprint\13-b3-readiness-and-dry-run-pack.md" "04-b3-readiness-and-dry-runs"
if errorlevel 1 goto :fail

call :run "prompts\beta-proof-sprint\14-beta-proof-final-audit.md" "05-final-audit-and-return-brief"
if errorlevel 1 goto :fail

git status --short > "%LOGDIR%\99-final-status.txt" 2>&1

echo.
echo [DONE] Unattended B3 documentation chain finished.
echo Read: output\beta-proof-sprint\FOUNDER_RETURN_BRIEF.md
echo Logs: %LOGDIR%
exit /b 0

:run
set "PROMPT=%~1"
set "NAME=%~2"
if not exist "%PROMPT%" (
  echo [BLOCKED] Missing prompt: %PROMPT%
  exit /b 30
)
echo.
echo ============================================================
echo Running %NAME%
echo Prompt: %PROMPT%
echo ============================================================

type "%PROMPT%" | codex exec -C . -s workspace-write > "%LOGDIR%\%NAME%.log" 2>&1
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" (
  echo [FAILED] %NAME% exited with code %RC%.
  echo See %LOGDIR%\%NAME%.log
  exit /b %RC%
)
echo [PASS] %NAME%
exit /b 0

:fail
echo.
echo [STOPPED] The chain stopped on the first failure. No later prompt was run.
echo Review output\beta-proof-sprint\chain-logs.
exit /b 1
