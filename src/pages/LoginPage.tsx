import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authStore } from '../stores/authStore'

export function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)
    const form = event.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value

    try {
      await new Promise((r) => setTimeout(r, 600))
      authStore.setAuth('mock-token', {
        id: '1',
        email: email || 'user@test.com',
        name: email?.split('@')[0] || 'User',
      })
      navigate('/dashboard')
    } catch {
      setError('Đăng nhập thất bại. Vui lòng thử lại.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-left-content">
          <Link to="/" className="login-logo">
            <span className="login-logo-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 21h18" />
                <path d="M3 10h18" />
                <path d="M5 6l7-3 7 3" />
                <path d="M4 10v11" />
                <path d="M20 10v11" />
                <path d="M8 14v3" />
                <path d="M12 14v3" />
                <path d="M16 14v3" />
              </svg>
            </span>
            <span>Chủ nghĩa xã hội khoa học</span>
          </Link>

          <span className="login-badge">CỔNG HỌC TẬP</span>

          <blockquote className="login-quote">
            &ldquo;Lý luận trở thành lực lượng vật chất ngay khi nó thâm nhập vào quần chúng.&rdquo;
          </blockquote>

          <div className="login-divider" />
          <p className="login-desc">
            Truy cập kho tài liệu số về phân tích lịch sử, chủ nghĩa duy vật biện chứng và kinh tế chính trị. Tham gia cộng đồng học giả và sinh viên toàn cầu.
          </p>

          <div className="login-stats">
            <span className="login-stats-avatars">
              <span className="login-avatar" />
              <span className="login-avatar" />
              <span className="login-avatar" />
            </span>
            <span>2.400+ học viên đang học tập</span>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-wrapper">
          <h1 className="login-title">Đăng nhập</h1>
          <p className="login-subtitle">
            Vui lòng nhập thông tin đăng nhập để truy cập khóa học của bạn.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="email">Email hoặc tên đăng nhập</label>
              <div className="login-input-wrap">
                <span className="login-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="text"
                  placeholder="name@academy.edu"
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">Mật khẩu</label>
              <div className="login-input-wrap">
                <span className="login-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {showPassword ? (
                      <>
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </>
                    ) : (
                      <>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="login-remember">
                <input type="checkbox" name="remember" />
                <span>Ghi nhớ đăng nhập</span>
              </label>
              <button type="button" className="login-forgot">
                Quên mật khẩu?
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              type="submit"
              className="login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>

            <p className="login-assist">
              Cần hỗ trợ kỹ thuật?{' '}
              <Link to="/chat" className="login-link">
                Liên hệ hỗ trợ sinh viên
              </Link>
            </p>
          </form>

          <p className="login-register">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="login-link">
              Đăng ký
            </Link>
          </p>
        </div>

        <p className="login-footer">
          © 2024 VIỆN CHỦ NGHĨA XÃ HỘI KHOA HỌC. BẢO MẬT 256-BIT.
        </p>
      </div>
    </div>
  )
}
