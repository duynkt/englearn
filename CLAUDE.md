# Ngữ cảnh dự án (đọc file này trước khi làm việc)

## Dự án là gì
EngLearn — website học tiếng Anh cho người Việt.
- Frontend: React + Vite + Tailwind.
- Backend: Express (giữ API key, gọi Claude API).
- Đóng gói: Docker + Docker Compose.

## Cấu trúc
- `src/App.jsx` — toàn bộ frontend (3 tab: Flashcard, Quiz, Chat AI).
- `src/main.jsx`, `index.html`, `vite.config.js` — khung React/Vite.
- `server/index.js` — backend Express, endpoint POST /api/chat gọi Claude API.
- `server/package.json`, `server/Dockerfile` — backend.
- `Dockerfile` — build frontend, phục vụ qua Nginx.
- `nginx.conf` — phục vụ SPA + proxy /api sang backend.
- `docker-compose.yml` — ghép frontend + backend.
- `.env.example` — mẫu biến môi trường (sao chép thành .env, điền key).

## Quy ước
- Giao diện và nội dung tiếng Việt. Comment tiếng Việt.
- KHÔNG hardcode API key. Frontend gọi /api/chat, backend giữ key qua biến môi trường.
- File .env KHÔNG commit (đã có trong .gitignore).

## Chạy
- Dev frontend: npm install && npm run dev
- Dev backend: cd server && npm install && ANTHROPIC_API_KEY=... npm start
- Docker: docker compose up --build  (mở http://localhost:8080)

## Hướng phát triển gợi ý
1. Lưu tiến độ học vào localStorage.
2. Tách dữ liệu ra src/data/.
3. Thêm nhiều bộ từ vựng theo chủ đề.
4. Đăng nhập / hồ sơ người dùng.
