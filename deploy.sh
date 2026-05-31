#!/bin/bash
# Script deploy chạy trên SERVER. Kéo code mới về và build lại container.
# Dùng: ./deploy.sh

set -e   # dừng ngay nếu có lỗi

echo "→ Pulling code mới từ GitHub..."
git pull

echo "→ Build và khởi động lại container..."
docker compose -f docker-compose.prod.yml up -d --build

echo "→ Dọn dẹp image cũ..."
docker image prune -f

echo "✅ Deploy xong! Kiểm tra log: docker compose -f docker-compose.prod.yml logs -f"
