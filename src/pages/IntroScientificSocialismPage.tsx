import { Link } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'

export function IntroScientificSocialismPage() {
  return (
    <Layout>
      <div className="intro-page">
        {/* Hero section */}
        <section
          className="intro-hero"
          aria-labelledby="intro-hero-title"
        >
          <div className="intro-hero-image">
            <div
              className="intro-hero-image-placeholder"
              style={{
                background: 'linear-gradient(135deg, #a67c52 0%, #8b6914 50%, #6b5344 100%)',
                borderRadius: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            />
          </div>
          <div className="intro-hero-content">
            <span className="intro-badge">MODULE GIỚI THIỆU</span>
            <h1 id="intro-hero-title">Lý thuyết và Nhà sáng lập</h1>
            <p>
              Khám phá nguồn gốc và các văn bản nền tảng của Chủ nghĩa xã hội khoa học. Hiểu cách nó phân biệt với các khái niệm không tưởng trước đó thông qua phân tích kinh tế-xã hội chặt chẽ.
            </p>
            <div className="intro-hero-buttons">
              <Link to="/key-concepts" className="intro-btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Bắt đầu học
              </Link>
              <Link to="/key-concepts" className="intro-btn-outline">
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

        {/* What is Scientific Socialism */}
        <section className="intro-section" aria-labelledby="what-is-title">
          <h2 id="what-is-title" className="intro-section-title">
            <span className="intro-section-icon intro-icon-lightbulb">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
              </svg>
            </span>
            Chủ nghĩa xã hội khoa học là gì?
          </h2>
          <div className="intro-two-col">
            <div className="intro-text-col">
              <p>
                Chủ nghĩa xã hội khoa học (Scientific Socialism) là học thuyết phân tích sự phát triển của xã hội bằng các phương pháp khoa học. Thuật ngữ được Friedrich Engels sử dụng để phân biệt với chủ nghĩa xã hội không tưởng của các nhà tư tưởng như Pierre-Joseph Proudhon.
              </p>
              <p>
                Karl Marx và Friedrich Engels đã xây dựng học thuyết dựa trên phân tích biện chứng duy vật và duy vật lịch sử. Khác với chủ nghĩa xã hội không tưởng, chủ nghĩa xã hội khoa học dựa trên phân tích hiện thực về phương thức sản xuất tư bản chủ nghĩa, đấu tranh giai cấp và vai trò lịch sử của giai cấp công nhân.
              </p>
            </div>
            <div className="intro-diagram-col">
              <div className="intro-diagram">
                <p className="intro-diagram-label">PHƯƠNG PHÁP CỐT LÕI</p>
                <div className="intro-diagram-box">
                  <strong>Biện chứng duy vật</strong>
                  <span>Nền tảng triết học</span>
                </div>
                <div className="intro-diagram-arrow">↓</div>
                <div className="intro-diagram-box">
                  <strong>Duy vật lịch sử</strong>
                  <span>Áp dụng vào xã hội/lịch sử</span>
                </div>
                <div className="intro-diagram-arrow">↓</div>
                <div className="intro-diagram-box intro-diagram-box-highlight">
                  <strong>Chủ nghĩa xã hội khoa học</strong>
                  <span>Lý thuyết chính trị & kinh tế</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Founders */}
        <section className="intro-section" aria-labelledby="founders-title">
          <h2 id="founders-title" className="intro-section-title">
            <span className="intro-section-icon intro-icon-people">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            Những nhà sáng lập
          </h2>
          <div className="intro-founders">
            <div className="intro-founder-card">
              <div className="intro-founder-avatar">
                <div
                  className="intro-founder-avatar-img"
                  style={{
                    background: 'linear-gradient(145deg, #6b7280 0%, #4b5563 100%)',
                  }}
                />
              </div>
              <div className="intro-founder-info">
                <h3>Karl Marx</h3>
                <span className="intro-founder-years">1818-1883</span>
                <p>
                  Nhà triết học, kinh tế học, sử học, xã hội học, lý luận gia chính trị, nhà báo và nhà cách mạng xã hội chủ nghĩa. Nổi tiếng với các tác phẩm &quot;Tuyên ngôn Đảng Cộng sản&quot; và &quot;Tư bản&quot;.
                </p>
              </div>
            </div>
            <div className="intro-founder-card">
              <div className="intro-founder-avatar">
                <div
                  className="intro-founder-avatar-img"
                  style={{
                    background: 'linear-gradient(145deg, #6b7280 0%, #4b5563 100%)',
                  }}
                />
              </div>
              <div className="intro-founder-info">
                <h3>Friedrich Engels</h3>
                <span className="intro-founder-years">1820-1895</span>
                <p>
                  Nhà triết học, khoa học xã hội, nhà báo và doanh nhân. Đồng tác giả &quot;Tuyên ngôn Đảng Cộng sản&quot; với Marx và biên tập tập hai và ba của &quot;Tư bản&quot; sau khi Marx qua đời.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Important Works */}
        <section className="intro-section" aria-labelledby="works-title">
          <h2 id="works-title" className="intro-section-title">
            <span className="intro-section-icon intro-icon-book">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            Tác phẩm quan trọng
          </h2>
          <p className="intro-works-desc">
            Các văn bản nền tảng thiết lập khuôn khổ cho phân tích duy vật lịch sử và phê phán kinh tế chính trị.
          </p>
          <div className="intro-works-grid">
            <div className="intro-work-card">
              <div className="intro-work-cover intro-work-cover-blue">
                <span>MARX & ENGELS</span>
                <strong>Tuyên ngôn Đảng Cộng sản</strong>
                <span className="intro-work-year">1848</span>
              </div>
              <h3>Tuyên ngôn Đảng Cộng sản</h3>
              <p>Giới thiệu ngắn gọn, dễ tiếp cận về lý thuyết xã hội, đấu tranh giai cấp...</p>
            </div>
            <div className="intro-work-card">
              <div className="intro-work-cover intro-work-cover-red">
                <span>KARL MARX</span>
                <strong>Tư bản</strong>
                <span className="intro-work-year">1867</span>
              </div>
              <h3>Tư bản: Phê phán kinh tế chính trị</h3>
              <p>Phân tích phê phán kinh tế chính trị, nhằm vạch ra các quy luật kinh tế...</p>
            </div>
            <div className="intro-work-card">
              <div className="intro-work-cover intro-work-cover-blue">
                <span>FRIEDRICH ENGELS</span>
                <strong>Chủ nghĩa xã hội: Không tưởng và Khoa học</strong>
                <span className="intro-work-year">1880</span>
              </div>
              <h3>Chủ nghĩa xã hội: Không tưởng và Khoa học</h3>
              <p>Giải thích sự khác biệt giữa chủ nghĩa xã hội không tưởng và khoa học...</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
