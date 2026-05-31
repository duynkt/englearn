# EngLearn — Website học tiếng Anh (bản khởi đầu)

Một ứng dụng web học tiếng Anh với 3 tính năng:
- 📇 **Flashcard** — học từ vựng, lật thẻ, đánh dấu từ đã thuộc
- ✍️ **Quiz ngữ pháp** — câu hỏi trắc nghiệm, chấm điểm tự động
- 💬 **Hội thoại với AI** — luyện viết tiếng Anh, AI sửa lỗi và giải thích (dùng Claude API)

Đây là **bản khởi đầu (starter)** để bạn mở bằng Claude Code và phát triển tiếp.

---

## 1. Yêu cầu trước khi chạy

- **Node.js 18 trở lên** — kiểm tra bằng lệnh `node --version`. Nếu chưa có, tải bản LTS tại nodejs.org.
- **Claude Code** — công cụ để phát triển tiếp dự án.

## 2. Cài Claude Code

Cách khuyên dùng (native installer, không cần Node):

- macOS / Linux: `curl -fsSL https://claude.ai/install.sh | bash`
- Windows (PowerShell): `irm https://claude.ai/install.ps1 | iex`

Hoặc qua npm (cần Node.js 18+): `npm install -g @anthropic-ai/claude-code`

Bạn cần một tài khoản Claude trả phí (Pro/Max) hoặc API key.

## 3. Chạy dự án này

```bash
# Ở trong thư mục dự án
npm install        # cài thư viện
npm run dev        # chạy server, mở http://localhost:5173
```

## 4. Phát triển tiếp với Claude Code

Mở terminal trong thư mục dự án rồi gõ:

```bash
claude
```

Sau đó nói chuyện bằng tiếng Việt với Claude, ví dụ:
- "Thêm tính năng lưu tiến độ học vào localStorage"
- "Thêm danh sách 50 từ vựng chủ đề du lịch vào flashcard"
- "Tạo trang đăng nhập"
- "Sửa lỗi nút quiz không chuyển câu"

File `CLAUDE.md` trong dự án đã ghi sẵn ngữ cảnh để Claude Code hiểu cấu trúc và làm việc hiệu quả hơn.

## 5. Bật tính năng hội thoại AI

Phần chat AI cần gọi Claude API. Bạn có 2 lựa chọn:
- **Đơn giản (chỉ để học/thử):** dùng trong môi trường Claude Artifacts thì API được lo sẵn.
- **Triển khai thật:** tạo một backend nhỏ giữ API key (không để lộ key ở frontend). Cứ nói với Claude Code "tạo backend Express để gọi Claude API an toàn" là được hướng dẫn.

---

Chúc bạn học vui và code vui! 🎉
