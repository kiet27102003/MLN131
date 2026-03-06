import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'

type OptionId = 'A' | 'B' | 'C' | 'D'

interface Question {
  id: number
  text: string
  options: { id: OptionId; label: string }[]
  correct: OptionId
}

const questions: Question[] = [
  {
    id: 1,
    text: 'Ai đã phát triển lý thuyết chủ nghĩa xã hội khoa học?',
    options: [
      { id: 'A', label: 'Adam Smith' },
      { id: 'B', label: 'Karl Marx và Friedrich Engels' },
      { id: 'C', label: 'John Locke' },
      { id: 'D', label: 'Max Weber' },
    ],
    correct: 'B',
  },
  {
    id: 2,
    text: 'Sự kiện nào đánh dấu cuộc cách mạng xã hội chủ nghĩa đầu tiên thành công?',
    options: [
      { id: 'A', label: 'Cách mạng Pháp' },
      { id: 'B', label: 'Cách mạng Công nghiệp' },
      { id: 'C', label: 'Cách mạng Tháng Mười Nga' },
      { id: 'D', label: 'Cách mạng Mỹ' },
    ],
    correct: 'C',
  },
  {
    id: 3,
    text: 'Tác phẩm nào được coi là nền tảng của chủ nghĩa xã hội khoa học?',
    options: [
      { id: 'A', label: 'Bàn về tự do' },
      { id: 'B', label: 'Tuyên ngôn Đảng Cộng sản' },
      { id: 'C', label: 'Của cải của các dân tộc' },
      { id: 'D', label: 'Đạo đức Tin Lành' },
    ],
    correct: 'B',
  },
  {
    id: 4,
    text: 'Khái niệm "giá trị thặng dư" được trình bày chi tiết trong tác phẩm nào?',
    options: [
      { id: 'A', label: 'Tuyên ngôn Đảng Cộng sản' },
      { id: 'B', label: 'Chủ nghĩa xã hội: Không tưởng và Khoa học' },
      { id: 'C', label: 'Tư bản (Das Kapital)' },
      { id: 'D', label: 'Gia đình thần thánh' },
    ],
    correct: 'C',
  },
]

export function QuizPage() {
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState<Record<number, OptionId | null>>({})
  const [showResult, setShowResult] = useState(false)

  const score = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correct ? 1 : 0)
  }, 0)

  const answeredCount = Object.values(answers).filter(Boolean).length
  const progressPercent = (answeredCount / questions.length) * 100

  return (
    <Layout>
      <div className="intro-page quiz-page">
        {/* Hero section */}
        <section
          className="intro-hero"
          aria-labelledby="quiz-hero-title"
        >
          <div className="intro-hero-image">
            <div
              className="intro-hero-image-placeholder quiz-hero-image"
              style={{
                background: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 50%, #1e293b 100%)',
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
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
              </svg>
            </div>
          </div>
          <div className="intro-hero-content">
            <span className="intro-badge">MODULE TRẮC NGHIỆM</span>
            <h1 id="quiz-hero-title">Trò chơi Trắc nghiệm</h1>
            <p>
              Kiểm tra kiến thức của bạn về chủ nghĩa xã hội khoa học qua các câu hỏi trắc nghiệm. Nắm vững lý thuyết, lịch sử và các tác phẩm nền tảng.
            </p>
            {!started ? (
              <div className="intro-hero-buttons">
                <button
                  type="button"
                  className="intro-btn-primary"
                  onClick={() => setStarted(true)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Bắt đầu làm bài
                </button>
                <Link to="/key-concepts" className="intro-btn-outline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  Ôn tập trước
                </Link>
              </div>
            ) : (
              <div className="quiz-hero-stats">
                <span className="quiz-stat">
                  <strong>{answeredCount}</strong> / {questions.length} câu đã trả lời
                </span>
                <button
                  type="button"
                  className="intro-btn-primary intro-btn-sm"
                  onClick={() => setShowResult(true)}
                  disabled={answeredCount < questions.length || showResult}
                >
                  {showResult ? `Điểm: ${score}/${questions.length}` : 'Xem kết quả'}
                </button>
              </div>
            )}
          </div>
        </section>

        {started && (
          <section className="intro-section" aria-labelledby="quiz-questions-title">
            <div className="quiz-header">
              <h2 id="quiz-questions-title" className="intro-section-title">
                <span className="intro-section-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <path d="M12 17h.01" />
                  </svg>
                </span>
                Câu hỏi trắc nghiệm
              </h2>
              <div className="quiz-progress">
                <div className="quiz-progress-bar">
                  <div
                    className="quiz-progress-fill"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="quiz-progress-label">{Math.round(progressPercent)}% hoàn thành</span>
              </div>
            </div>

            <div className="quiz-questions">
              {questions.map((q) => (
                <div key={q.id} className="quiz-question-card">
                  <div className="quiz-question-header">
                    <span className="quiz-question-number">Câu {q.id}</span>
                    {showResult && answers[q.id] === q.correct && (
                      <span className="quiz-question-badge quiz-badge-correct">Đúng</span>
                    )}
                    {showResult && answers[q.id] !== q.correct && answers[q.id] && (
                      <span className="quiz-question-badge quiz-badge-wrong">Sai</span>
                    )}
                  </div>
                  <p className="quiz-question-text">{q.text}</p>

                  <div className="quiz-options">
                    {q.options.map((opt) => {
                      const isSelected = answers[q.id] === opt.id
                      const isCorrect = showResult && opt.id === q.correct
                      const isWrong = showResult && isSelected && opt.id !== q.correct

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            if (!showResult) {
                              setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                            }
                          }}
                          disabled={showResult}
                          className={`quiz-option ${isSelected ? 'quiz-option-selected' : ''} ${isCorrect ? 'quiz-option-correct' : ''} ${isWrong ? 'quiz-option-wrong' : ''}`}
                        >
                          <span className="quiz-option-letter">{opt.id}</span>
                          <span className="quiz-option-label">{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {showResult && (
              <div className="quiz-result-card">
                <h3>Kết quả của bạn</h3>
                <p className="quiz-result-score">
                  Bạn đạt <strong>{score}</strong> / {questions.length} câu đúng
                  ({Math.round((score / questions.length) * 100)}%)
                </p>
                <div className="quiz-result-actions">
                  <button
                    type="button"
                    className="intro-btn-primary"
                    onClick={() => {
                      setAnswers({})
                      setShowResult(false)
                    }}
                  >
                    Làm lại
                  </button>
                  <Link to="/key-concepts" className="intro-btn-outline">
                    Ôn tập thêm
                  </Link>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </Layout>
  )
}
