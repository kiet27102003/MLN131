import { Link } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'

const modules = [
  {
    to: '/introduction',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8" />
        <path d="M8 11h8" />
      </svg>
    ),
    title: 'Giới thiệu',
    description: 'Bắt đầu từ khái niệm, những người sáng lập và các tác phẩm kinh điển của chủ nghĩa xã hội khoa học.',
  },
  {
    to: '/timeline',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Dòng thời gian tương tác',
    description: 'Theo dõi những mốc phát triển quan trọng từ thế kỷ XIX đến thời kỳ Đổi mới ở Việt Nam.',
  },
  {
    to: '/key-concepts',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
    title: 'Khái niệm then chốt',
    description: 'Nắm vững các khái niệm cơ bản: biện chứng, duy vật lịch sử, giá trị thặng dư và giai cấp công nhân.',
  },
  {
    to: '/quiz',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    ),
    title: 'Trò chơi trắc nghiệm',
    description: 'Tự kiểm tra mức độ hiểu bài qua các câu hỏi trắc nghiệm tương tác.',
  },
  {
    to: '/vietnam-path',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
    title: 'Con đường Việt Nam đi lên CNXH',
    description: 'Tìm hiểu cách Việt Nam vận dụng các nguyên lý CNXH trong nền kinh tế thị trường định hướng XHCN.',
  },
  {
    to: '/chat',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    ),
    title: 'Hỏi AI',
    description: 'Đặt câu hỏi bất cứ khi nào cần làm rõ kiến thức với trợ lý AI.',
  },
]

export function HomePage() {
  return (
    <Layout hideFooter>
      <div className="home-page">
        <main>
        <div className="app-container">
          <section className="home-hero" aria-labelledby="hero-title">
            <div style={{ position: 'relative', zIndex: 1, maxWidth: 720 }}>
              <h1
                id="hero-title"
                style={{
                  fontSize: '2.5rem',
                  fontWeight: 700,
                  margin: 0,
                  marginBottom: 8,
                  color: '#ffffff',
                }}
              >
                Chủ nghĩa xã hội khoa học
              </h1>
              <p
                className="home-hero-subtitle"
                style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  margin: 0,
                  marginBottom: 16,
                  color: 'var(--hp-yellow)',
                }}
              >
                Học tập tương tác
              </p>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.9)',
                  marginBottom: 28,
                }}
              >
                Khám phá các tác phẩm nền tảng của Marx và Engels qua cổng học thuật trực quan. Tìm hiểu lịch sử, lý luận và sự phát triển liên tục của tư tưởng xã hội chủ nghĩa.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link
                  to="/introduction"
                  style={{
                    padding: '12px 24px',
                    borderRadius: 10,
                    backgroundColor: 'var(--hp-yellow)',
                    color: 'var(--hp-text-dark)',
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: 'none',
                  }}
                >
                  Bắt đầu khóa học
                </Link>
                <Link
                  to="/key-concepts"
                  style={{
                    padding: '12px 24px',
                    borderRadius: 10,
                    backgroundColor: 'transparent',
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: 'none',
                    border: '2px solid rgba(255,255,255,0.8)',
                  }}
                >
                  Xem chương trình
                </Link>
              </div>
            </div>
          </section>

          <section aria-labelledby="modules-title">
            <h2
              id="modules-title"
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                margin: 0,
                marginBottom: 8,
                color: 'var(--hp-text-dark)',
              }}
            >
              Các module học tập
            </h2>
            <p
              style={{
                fontSize: 15,
                color: 'var(--hp-text-muted)',
                marginBottom: 32,
              }}
            >
              Chọn một module để tiếp tục hành trình học tập của bạn.
            </p>

            <div className="home-modules-grid">
              {modules.map(({ to, icon, title, description }) => (
                <Link
                  key={to}
                  to={to}
                  className="home-module-card"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'rgba(185, 28, 28, 0.1)',
                      color: 'var(--hp-red)',
                      marginBottom: 16,
                    }}
                  >
                    {icon}
                  </span>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      margin: 0,
                      marginBottom: 8,
                      color: 'var(--hp-text-dark)',
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--hp-text-muted)',
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <footer className="home-footer">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 12, flexWrap: 'wrap' }}>
            <Link to="/introduction" style={{ color: 'var(--hp-text-muted)', textDecoration: 'none' }}>
              Về dự án
            </Link>
            <Link to="/chat" style={{ color: 'var(--hp-text-muted)', textDecoration: 'none' }}>
              Liên hệ giảng viên
            </Link>
            <Link to="/key-concepts" style={{ color: 'var(--hp-text-muted)', textDecoration: 'none' }}>
              Tài liệu
            </Link>
            <a href="#" style={{ color: 'var(--hp-text-muted)', textDecoration: 'none' }}>
              Điều khoản sử dụng
            </a>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--hp-text-muted)' }}>
            © 2024 Dự án giáo dục đại học. Thiết kế cho mục đích học thuật.
          </p>
        </footer>
        </main>
      </div>
    </Layout>
  )
}
