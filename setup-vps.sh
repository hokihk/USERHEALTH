#!/bin/bash
# =====================================================
#   User Health Platform - VPS Auto Setup Script
#   Run this on a fresh Ubuntu 20.04/22.04 VPS
# =====================================================

set -e

echo ""
echo "  =========================================="
echo "   منصة User Health - إعداد السيرفر"
echo "  =========================================="
echo ""

# Update system
echo "[1/4] تحديث النظام..."
apt-get update -qq && apt-get upgrade -y -qq

# Install Docker
echo "[2/4] تثبيت Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com | sh -s -- -y
    usermod -aG docker $USER
fi

# Install Docker Compose plugin
echo "[3/4] تثبيت Docker Compose..."
apt-get install -y docker-compose-plugin -qq

# Start the platform
echo "[4/4] تشغيل المنصة..."
docker compose up --build -d

echo ""
echo "  =========================================="
echo "   اكتمل الإعداد بنجاح!"
echo ""
echo "   المنصة تعمل على:"
SERVER_IP=$(curl -s ifconfig.me 2>/dev/null || echo "YOUR_SERVER_IP")
echo "   http://$SERVER_IP"
echo ""
echo "   بيانات الدخول:"
echo "   admin@userhealth.com / Password123!"
echo "  =========================================="
echo ""
