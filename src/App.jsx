import React, { useState } from 'react'

/* =========================================================================
   EngLearn — ứng dụng học tiếng Anh
   File này gộp cả 3 tính năng để dễ đọc khi mới bắt đầu.
   Khi mở rộng, hãy tách thành các component riêng (xem CLAUDE.md).
   ========================================================================= */

// ---- Dữ liệu mẫu: từ vựng (nên chuyển ra src/data/ khi nhiều lên) ----
const VOCABULARY = [
  { en: 'serendipity', vi: 'sự tình cờ may mắn', example: 'Meeting you was pure serendipity.' },
  { en: 'resilient', vi: 'kiên cường, dẻo dai', example: 'She is resilient after every setback.' },
  { en: 'eloquent', vi: 'hùng hồn, lưu loát', example: 'He gave an eloquent speech.' },
  { en: 'meticulous', vi: 'tỉ mỉ, cẩn thận', example: 'A meticulous plan leaves nothing to chance.' },
  { en: 'ambiguous', vi: 'mơ hồ, đa nghĩa', example: 'The instructions were ambiguous.' },
]

// ---- Dữ liệu mẫu: câu hỏi ngữ pháp ----
const QUIZ = [
  {
    q: 'She ___ to the gym every morning.',
    options: ['go', 'goes', 'going', 'gone'],
    answer: 1,
    explain: 'Chủ ngữ "She" (ngôi thứ ba số ít) ở thì hiện tại đơn cần thêm "s/es" → goes.',
  },
  {
    q: 'If I ___ rich, I would travel the world.',
    options: ['am', 'was', 'were', 'be'],
    answer: 2,
    explain: 'Câu điều kiện loại 2 dùng "were" cho mọi chủ ngữ → If I were rich.',
  },
  {
    q: 'I have lived here ___ 2010.',
    options: ['for', 'since', 'from', 'during'],
    answer: 1,
    explain: '"Since" đi với mốc thời gian cụ thể (2010); "for" đi với khoảng thời gian.',
  },
]

export default function App() {
  const [tab, setTab] = useState('flashcard')

  return (
    <div className="min-h-screen" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
      {/* Header */}
      <header className="border-b-2 border-black/10">
        <div className="max-w-3xl mx-auto px-5 py-5 flex items-center justify-between">
          <h1 className="font-display text-3xl font-black tracking-tight">
            Eng<span style={{ color: 'var(--accent)' }}>Learn</span>
          </h1>
          <span className="text-xs uppercase tracking-widest opacity-50">học tiếng anh</span>
        </div>
        {/* Tabs */}
        <nav className="max-w-3xl mx-auto px-5 flex gap-1">
          {[
            ['flashcard', '📇 Flashcard'],
            ['quiz', '✍️ Ngữ pháp'],
            ['chat', '💬 Hội thoại AI'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors ${
                tab === key ? 'bg-white shadow-sm' : 'opacity-50 hover:opacity-80'
              }`}
              style={tab === key ? { color: 'var(--accent)' } : {}}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-8">
        {tab === 'flashcard' && <Flashcards />}
        {tab === 'quiz' && <Quiz />}
        {tab === 'chat' && <ChatAI />}
      </main>
    </div>
  )
}

/* ========================= TÍNH NĂNG 1: FLASHCARD ========================= */
function Flashcards() {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState([]) // các từ đã đánh dấu "đã thuộc"

  const card = VOCABULARY[index]

  const next = () => {
    setFlipped(false)
    setIndex((i) => (i + 1) % VOCABULARY.length)
  }
  const markKnown = () => {
    if (!known.includes(index)) setKnown([...known, index])
    next()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4 text-sm opacity-60">
        <span>Thẻ {index + 1} / {VOCABULARY.length}</span>
        <span>Đã thuộc: {known.length}</span>
      </div>

      {/* Thẻ — bấm để lật */}
      <button
        onClick={() => setFlipped(!flipped)}
        className="w-full bg-white rounded-2xl shadow-lg p-12 text-center min-h-[280px] flex flex-col items-center justify-center transition-transform hover:-translate-y-1"
      >
        {!flipped ? (
          <>
            <span className="text-xs uppercase tracking-widest opacity-40 mb-3">English</span>
            <span className="font-display text-4xl font-bold">{card.en}</span>
            <span className="text-sm opacity-40 mt-6">Bấm để xem nghĩa</span>
          </>
        ) : (
          <>
            <span className="text-xs uppercase tracking-widest opacity-40 mb-3">Tiếng Việt</span>
            <span className="font-display text-3xl font-semibold" style={{ color: 'var(--accent)' }}>
              {card.vi}
            </span>
            <span className="text-sm italic opacity-60 mt-5">"{card.example}"</span>
          </>
        )}
      </button>

      <div className="flex gap-3 mt-6">
        <button
          onClick={markKnown}
          className="flex-1 py-3 rounded-xl bg-black/5 font-medium hover:bg-black/10 transition-colors"
        >
          ✓ Đã thuộc
        </button>
        <button
          onClick={next}
          className="flex-1 py-3 rounded-xl font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--accent)' }}
        >
          Tiếp theo →
        </button>
      </div>
    </div>
  )
}

/* ========================= TÍNH NĂNG 2: QUIZ NGỮ PHÁP ========================= */
function Quiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const item = QUIZ[index]

  const choose = (i) => {
    if (selected !== null) return // đã chọn rồi thì không cho chọn lại
    setSelected(i)
    if (i === item.answer) setScore((s) => s + 1)
  }
  const next = () => {
    if (index + 1 >= QUIZ.length) {
      setDone(true)
    } else {
      setIndex((i) => i + 1)
      setSelected(null)
    }
  }
  const restart = () => {
    setIndex(0); setSelected(null); setScore(0); setDone(false)
  }

  if (done) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <span className="text-5xl">🎉</span>
        <h2 className="font-display text-3xl font-bold mt-4">Hoàn thành!</h2>
        <p className="text-lg mt-2 opacity-70">
          Bạn đúng <strong style={{ color: 'var(--accent)' }}>{score}</strong> / {QUIZ.length} câu
        </p>
        <button
          onClick={restart}
          className="mt-6 px-6 py-3 rounded-xl font-medium text-white"
          style={{ background: 'var(--accent)' }}
        >
          Làm lại
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4 text-sm opacity-60">
        <span>Câu {index + 1} / {QUIZ.length}</span>
        <span>Điểm: {score}</span>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="font-display text-2xl font-semibold mb-6">{item.q}</p>
        <div className="space-y-2.5">
          {item.options.map((opt, i) => {
            const isAnswer = i === item.answer
            const isPicked = i === selected
            let cls = 'border-black/10 hover:border-black/30'
            if (selected !== null) {
              if (isAnswer) cls = 'border-green-500 bg-green-50'
              else if (isPicked) cls = 'border-red-400 bg-red-50'
              else cls = 'border-black/5 opacity-50'
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-all ${cls}`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div className="mt-5 p-4 rounded-xl bg-black/5 text-sm">
            <strong>Giải thích: </strong>{item.explain}
          </div>
        )}
      </div>

      {selected !== null && (
        <button
          onClick={next}
          className="w-full mt-4 py-3 rounded-xl font-medium text-white"
          style={{ background: 'var(--accent)' }}
        >
          {index + 1 >= QUIZ.length ? 'Xem kết quả' : 'Câu tiếp theo →'}
        </button>
      )}
    </div>
  )
}

/* ========================= TÍNH NĂNG 3: HỘI THOẠI AI ========================= */
function ChatAI() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Xin chào! Hãy viết một câu tiếng Anh bất kỳ, mình sẽ sửa lỗi và giải thích nhé. 😊' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setLoading(true)

    try {
      // Gọi backend của mình (không gọi Claude API trực tiếp ở frontend
      // để không lộ API key). Backend ở server/index.js sẽ giữ key.
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const data = await res.json()
      const reply = data.reply || data.error || 'Xin lỗi, có lỗi xảy ra.'
      setMessages((m) => [...m, { role: 'assistant', text: reply }])
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: 'assistant', text: '⚠️ Không gọi được backend. Kiểm tra server đã chạy và biến ANTHROPIC_API_KEY chưa.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg flex flex-col h-[480px]">
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                m.role === 'user' ? 'text-white' : 'bg-black/5'
              }`}
              style={m.role === 'user' ? { background: 'var(--accent)' } : {}}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && <div className="text-sm opacity-40">AI đang soạn...</div>}
      </div>

      <div className="border-t border-black/10 p-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Viết một câu tiếng Anh..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-black/5 outline-none text-sm"
        />
        <button
          onClick={send}
          disabled={loading}
          className="px-5 py-2.5 rounded-xl font-medium text-white disabled:opacity-50"
          style={{ background: 'var(--accent)' }}
        >
          Gửi
        </button>
      </div>
    </div>
  )
}
