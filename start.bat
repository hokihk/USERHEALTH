@echo off
chcp 65001 >nul
title User Health Platform

echo.
echo  ==========================================
echo    منصة User Health - بدء التشغيل
echo  ==========================================
echo.

REM Check Docker
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  [خطأ] Docker غير مثبت على هذا الجهاز.
    echo.
    echo  يرجى تثبيت Docker Desktop من:
    echo  https://www.docker.com/products/docker-desktop
    echo.
    pause
    exit /b 1
)

REM Check if already running
docker ps | findstr "userhealth_web" >nul 2>&1
if %errorlevel% equ 0 (
    echo  المنصة تعمل بالفعل!
    echo.
    echo  افتح المتصفح على: http://localhost
    echo.
    pause
    exit /b 0
)

echo  جاري تشغيل جميع الخدمات...
echo  (قد يستغرق الأمر بضع دقائق في أول مرة)
echo.

docker-compose up --build -d

if %errorlevel% neq 0 (
    echo.
    echo  [خطأ] فشل التشغيل. تحقق من تشغيل Docker Desktop.
    pause
    exit /b 1
)

echo.
echo  ==========================================
echo    المنصة تعمل بنجاح!
echo.
echo    افتح المتصفح على:
echo    http://localhost
echo  ==========================================
echo.

REM Open browser automatically
timeout /t 3 >nul
start http://localhost

pause
