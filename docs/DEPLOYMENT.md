# Hướng dẫn triển khai Docker (Development & Production)

Tài liệu này hướng dẫn cách chạy ứng dụng Bio-Link bằng Docker cho cả môi trường phát triển và môi trường thực tế.

## 1. Môi trường Phát triển (Development)

Sử dụng `docker-compose.yml` để khởi chạy ứng dụng cùng với Meilisearch.

### Bước 1: Chuẩn bị file .env
Đảm bảo bạn đã cấu hình các biến môi trường trong file `.env` ở thư mục gốc:
```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"
MEILISEARCH_MASTER_KEY="masterKey"
GITHUB_ID="..."
GITHUB_SECRET="..."
```

### Bước 2: Chạy Docker Compose
```bash
docker-compose up --build
```
Ứng dụng sẽ chạy tại: `http://localhost:3000`
Meilisearch sẽ chạy tại: `http://localhost:7700`

### Tính năng:
- **Hot-reloading**: Khi bạn sửa code ở máy local, ứng dụng trong Docker sẽ tự động cập nhật.
- **Dữ liệu bền vững**: Dữ liệu của Meilisearch được lưu trong volume `meili_data`.

---

## 2. Môi trường Thực tế (Production)

Sử dụng `Dockerfile` (multi-stage build) để tạo image tối ưu dung lượng.

### Bước 1: Build Docker Image
```bash
docker build -t biolink-prod .
```

### Bước 2: Chạy Container
```bash
docker run -p 3000:3000 \
  --env-file .env \
  biolink-prod
```

### Lưu ý quan trọng cho Production:
- Image sử dụng tính năng `standalone` của Next.js giúp giảm dung lượng đáng kể.
- Bạn cần cung cấp đầy đủ các biến môi trường thông qua `--env-file` hoặc cấu hình của nền tảng triển khai (Vercel, AWS, DigitalOcean, v.v.).

---

## 3. Các lệnh hữu ích

- **Dừng các services**: `docker-compose down`
- **Xóa toàn bộ dữ liệu (bao gồm database local nếu có)**: `docker-compose down -v`
- **Xem log**: `docker-compose logs -f app`
- **Truy cập vào terminal của container**: `docker exec -it [container_id] sh`

---

## 4. Cấu trúc Docker
- `Dockerfile`: Dùng cho Production (tối ưu hóa).
- `Dockerfile.dev`: Dùng cho Development (hỗ trợ hot-reloading).
- `docker-compose.yml`: Quản lý nhiều services (App + Meilisearch).
- `.dockerignore`: Loại bỏ các file thừa để tăng tốc độ build.
