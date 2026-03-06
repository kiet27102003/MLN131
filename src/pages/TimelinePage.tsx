import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'

const timelineEvents = [
  {
    year: 1848,
    title: 'Tuyên ngôn Đảng Cộng sản',
    description:
      'Karl Marx và Friedrich Engels xuất bản Tuyên ngôn Đảng Cộng sản, trình bày những nguyên lý cơ bản của chủ nghĩa cộng sản và vai trò lịch sử của giai cấp vô sản.',
  },
  {
    year: 1867,
    title: 'Tư bản (Das Kapital)',
    description:
      'Tập I của Tư bản được xuất bản, phân tích khoa học về phương thức sản xuất tư bản chủ nghĩa và cơ chế tạo ra giá trị thặng dư.',
  },
  {
    year: 1917,
    title: 'Cách mạng Tháng Mười Nga',
    description:
      'Cách mạng Tháng Mười Nga thành công, mở ra nhà nước xã hội chủ nghĩa đầu tiên trên thế giới.',
  },
  {
    year: 1945,
    title: 'Việt Nam giành độc lập',
    description:
      'Cách mạng Tháng Tám thành công, nước Việt Nam Dân chủ Cộng hòa ra đời dưới sự lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh.',
  },
  {
    year: 1986,
    title: 'Công cuộc Đổi mới tại Việt Nam',
    description:
      'Đại hội VI của Đảng Cộng sản Việt Nam khởi xướng đường lối Đổi mới, xây dựng nền kinh tế thị trường định hướng xã hội chủ nghĩa.',
  },
] as const

type TimelineEvent = (typeof timelineEvents)[number]

export function TimelinePage() {
  const [selected, setSelected] = useState<TimelineEvent | null>(
    timelineEvents[0],
  )

  return (
    <Layout>
      <div className="intro-page timeline-page">
        {/* Hero section */}
        <section
          className="intro-hero"
          aria-labelledby="timeline-hero-title"
        >
          <div className="intro-hero-image">
            <div
              className="intro-hero-image-placeholder timeline-hero-image"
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
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1.5"
                style={{ margin: 'auto' }}
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
          </div>
          <div className="intro-hero-content">
            <span className="intro-badge">MODULE DÒNG THỜI GIAN</span>
            <h1 id="timeline-hero-title">Dòng thời gian tương tác</h1>
            <p>
              Khám phá những mốc quan trọng trong sự hình thành và phát triển của chủ nghĩa xã hội khoa học và con đường cách mạng ở Việt Nam.
            </p>
            <div className="intro-hero-buttons">
              <Link to="/key-concepts" className="intro-btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Bắt đầu học
              </Link>
              <Link to="/introduction" className="intro-btn-outline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                Chương trình
              </Link>
            </div>
          </div>
        </section>

        {/* Timeline section */}
        <section className="intro-section" aria-labelledby="timeline-title">
          <h2 id="timeline-title" className="intro-section-title">
            <span className="intro-section-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            Các mốc sự kiện quan trọng
          </h2>
          <p className="intro-works-desc">
            Chọn một mốc thời gian để tìm hiểu chi tiết về sự kiện và ý nghĩa lịch sử của nó.
          </p>

          <div className="timeline-interactive">
            <div className="timeline-pills">
              {timelineEvents.map((event) => {
                const isActive = selected?.year === event.year
                return (
                  <button
                    key={event.year}
                    type="button"
                    onClick={() => setSelected(event)}
                    className={`timeline-pill ${isActive ? 'timeline-pill-active' : ''}`}
                  >
                    <span className="timeline-pill-year">{event.year}</span>
                    <span className="timeline-pill-title">{event.title}</span>
                  </button>
                )
              })}
            </div>
            <div className="timeline-progress" aria-hidden="true" />

            {selected && (
              <div className="timeline-detail" aria-live="polite">
                <span className="timeline-detail-year">{selected.year}</span>
                <h3 className="timeline-detail-title">{selected.title}</h3>
                <p className="timeline-detail-desc">{selected.description}</p>
              </div>
            )}
          </div>

          {/* Vertical timeline */}
          <div className="timeline-vertical">
            {timelineEvents.map((event, index) => (
              <div key={event.year} className="timeline-vertical-item">
                <div className="timeline-vertical-dot">
                  <span className="timeline-vertical-year">{event.year}</span>
                </div>
                {index < timelineEvents.length - 1 && (
                  <div className="timeline-vertical-line" />
                )}
                <div className="timeline-vertical-content">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  )
}
