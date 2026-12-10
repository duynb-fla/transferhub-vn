@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua tim thay Node.js. Hay cai Node.js ban 20 tro len roi mo lai tep nay.
  pause
  exit /b 1
)
if not exist "node_modules\@aws-sdk\client-s3" (
  echo Dang cai cac thu vien can thiet cho TransferHub...
  call npm install
  if errorlevel 1 (
    echo Khong cai duoc thu vien. Hay kiem tra ket noi Internet va thu lai.
    pause
    exit /b 1
  )
)
start "May chu TransferHub" cmd /k "cd /d ""%~dp0"" && npm start"
timeout /t 2 /nobreak >nul
start "" http://localhost:3000
echo TransferHub dang mo trong trinh duyet.
echo Khong dong cua so may chu neu ban muon tiep tuc choi.
pause
