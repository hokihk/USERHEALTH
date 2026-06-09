#!/bin/bash

echo ""
echo " =========================================="
echo "   منصة User Health - بدء التشغيل"
echo " =========================================="
echo ""

# Check Docker
if ! command -v docker &> /dev/null; then
    echo " [خطأ] Docker غير مثبت."
    echo " يرجى تثبيته من: https://www.docker.com/get-docker"
    exit 1
fi

# Check if already running
if docker ps | grep -q "userhealth_web"; then
    echo " المنصة تعمل بالفعل!"
    echo " افتح: http://localhost"
    exit 0
fi

echo " جاري تشغيل جميع الخدمات..."
docker-compose up --build -d

if [ $? -ne 0 ]; then
    echo ""
    echo " [خطأ] فشل التشغيل."
    exit 1
fi

echo ""
echo " =========================================="
echo "   المنصة تعمل على: http://localhost"
echo " =========================================="
echo ""

# Open browser on Mac
if command -v open &> /dev/null; then
    sleep 3 && open http://localhost &
fi
