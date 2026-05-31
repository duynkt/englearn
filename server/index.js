import express from 'express'

// Backend nhỏ giữ API key an toàn (KHÔNG để key ở frontend).
// Nhận câu của học viên từ frontend, gọi Claude API, trả lời về.

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3001
const API_KEY = process.env.ANTHROPIC_API_KEY // lấy từ biến môi trường, không hardcode

app.post('/api/chat', async (req, res) => {
  const { text } = req.body
  if (!text) return res.status(400).json({ error: 'Thiếu nội dung' })
  if (!API_KEY) return res.status(500).json({ error: 'Server chưa cấu hình ANTHROPIC_API_KEY' })

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: `Bạn là giáo viên tiếng Anh thân thiện cho người Việt. Học viên viết: "${text}". Hãy: 1) Sửa lỗi (nếu có), 2) Đưa câu đúng, 3) Giải thích ngắn gọn bằng tiếng Việt. Trả lời gọn gàng.`,
          },
        ],
      }),
    })
    const data = await r.json()
    const reply = data.content?.map((c) => c.text || '').join('\n') || 'Xin lỗi, có lỗi xảy ra.'
    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Lỗi gọi Claude API' })
  }
})

// Endpoint kiểm tra sức khỏe (dùng cho Docker healthcheck)
app.get('/health', (_req, res) => res.json({ ok: true }))

app.listen(PORT, () => console.log(`Backend chạy ở cổng ${PORT}`))
