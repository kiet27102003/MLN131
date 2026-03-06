import { useState } from 'react'
import { Layout } from '../components/layout/Layout'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const suggestedPrompts = [
  'Khái niệm giai cấp là gì?',
  'Liên minh công - nông trong cách mạng?',
  'Giải thích giá trị thặng dư',
  'Sự khác biệt giữa CNXH không tưởng và khoa học?',
  'Vai trò của giai cấp công nhân?',
]

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Xin chào! Tôi là trợ lý AI hỗ trợ học tập về Chủ nghĩa xã hội khoa học. Bạn có thể đặt câu hỏi về lý thuyết, lịch sử, các nhà sáng lập Marx và Engels, hoặc bất kỳ chủ đề nào liên quan. Bạn muốn tìm hiểu gì?',
    },
  ])
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Đây là tính năng demo. Trong phiên bản đầy đủ, tôi sẽ trả lời chi tiết dựa trên nội dung học tập. Bạn có thể thử các câu hỏi gợi ý bên dưới hoặc đặt câu hỏi của riêng bạn.',
      }
      setMessages((prev) => [...prev, aiMsg])
    }, 800)
  }

  const handleSuggestion = (text: string) => {
    setInput(text)
  }

  return (
    <Layout>
      <div className="intro-page chat-page">
        {/* Hero section */}
        <section
          className="intro-hero"
          aria-labelledby="chat-hero-title"
        >
          <div className="intro-hero-image">
            <div
              className="intro-hero-image-placeholder chat-hero-image"
              style={{
                background: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 50%, #1e293b 100%)',
                borderRadius: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1.5"
              >
                <path d="M12 8V4H8" />
                <rect width="16" height="12" x="4" y="8" rx="2" />
                <path d="M2 14h2" />
                <path d="M20 14h2" />
                <path d="M15 13v2" />
                <path d="M9 13v2" />
              </svg>
            </div>
          </div>
          <div className="intro-hero-content">
            <span className="intro-badge">MODULE HỎI AI</span>
            <h1 id="chat-hero-title">Trợ lý AI học tập</h1>
            <p>
              Đặt câu hỏi bất cứ khi nào cần làm rõ kiến thức về Chủ nghĩa xã hội khoa học. Trợ lý AI sẽ hỗ trợ bạn hiểu sâu hơn về lý thuyết, lịch sử và các khái niệm then chốt.
            </p>
            <div className="intro-hero-buttons">
              <a href="#chat-area" className="intro-btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Bắt đầu trò chuyện
              </a>
            </div>
          </div>
        </section>

        {/* Chat section */}
        <section
          id="chat-area"
          className="intro-section chat-section"
          aria-labelledby="chat-title"
        >
          <h2 id="chat-title" className="intro-section-title">
            <span className="intro-section-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            Trò chuyện với AI
          </h2>
          <p className="intro-works-desc">
            Đặt câu hỏi liên quan đến Chủ nghĩa xã hội khoa học. Bạn có thể hỏi về khái niệm, lịch sử, tác phẩm, hoặc bất kỳ chủ đề nào trong chương trình học.
          </p>

          <div className="chat-container">
            <div className="chat-messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-bubble chat-bubble-${msg.role}`}
                >
                  {msg.role === 'assistant' && (
                    <span className="chat-bubble-avatar">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 8V4H8" />
                        <rect width="16" height="12" x="4" y="8" rx="2" />
                      </svg>
                    </span>
                  )}
                  <div className="chat-bubble-content">
                    {msg.role === 'assistant' && <strong className="chat-bubble-label">AI</strong>}
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="chat-form">
              <div className="chat-input-row">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Nhập câu hỏi của bạn..."
                  rows={2}
                  className="chat-textarea"
                />
                <button type="submit" className="chat-send-btn" disabled={!input.trim()}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 2L11 13" />
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                  </svg>
                  Gửi
                </button>
              </div>
              <div className="chat-suggestions">
                <span className="chat-suggestions-label">Gợi ý câu hỏi:</span>
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="chat-suggestion-chip"
                    onClick={() => handleSuggestion(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </section>
      </div>
    </Layout>
  )
}
