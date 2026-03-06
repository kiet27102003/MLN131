import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { authStore } from '../stores/authStore'

export function AuthPage() {
  const location = useLocation()
  const isRegisterRoute = location.pathname === '/register'
  const [mode, setMode] = useState<'login' | 'register'>(isRegisterRoute ? 'register' : 'login')

  useEffect(() => {
    setMode(isRegisterRoute ? 'register' : 'login')
  }, [isRegisterRoute])

  const [loginSubmitting, setLoginSubmitting] = useState(false)
  const [registerSubmitting, setRegisterSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [registerError, setRegisterError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoginError(null)
    setLoginSubmitting(true)
    const form = e.currentTarget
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
      setLoginError('Đăng nhập thất bại. Vui lòng thử lại.')
    } finally {
      setLoginSubmitting(false)
    }
  }

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setRegisterError(null)
    setRegisterSubmitting(true)
    const form = e.currentTarget

    try {
      await new Promise((r) => setTimeout(r, 600))
      authStore.setAuth('mock-token', {
        id: '1',
        email: (form.elements.namedItem('email') as HTMLInputElement)?.value || 'user@test.com',
        name: (form.elements.namedItem('name') as HTMLInputElement)?.value || 'User',
      })
      navigate('/dashboard')
    } catch {
      setRegisterError('Đăng ký thất bại. Vui lòng thử lại.')
    } finally {
      setRegisterSubmitting(false)
    }
  }

  const showRegister = () => {
    setMode('register')
    setLoginError(null)
    setRegisterError(null)
    navigate('/register', { replace: true })
  }

  const showLogin = () => {
    setMode('login')
    setLoginError(null)
    setRegisterError(null)
    navigate('/login', { replace: true })
  }

  return (
    <div className="auth-page-wrapper">
      <div className={`auth-card ${mode === 'register' ? 'auth-card-register' : ''}`}>
        {/* Left panel */}
        <div className={`auth-panel auth-panel-left ${mode === 'login' ? 'auth-panel-form' : 'auth-panel-welcome'}`}>
          {mode === 'login' ? (
            /* Sign In form - left when login */
            <div className="auth-form-section">
              <Link to="/" className="auth-brand">
                <span className="auth-brand-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    <path d="M8 7h8" />
                    <path d="M8 11h8" />
                  </svg>
                </span>
                <span>Dự án Chủ nghĩa Xã hội Khoa học</span>
              </Link>
              <h1 className="auth-title">Đăng nhập</h1>
              <p className="auth-subtitle">Chào mừng trở lại, Đồng chí. Vui lòng nhập thông tin đăng nhập.</p>

              <form onSubmit={handleLogin} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="email">EMAIL CƠ QUAN</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="dongchi@coquan.edu.vn"
                      required
                      autoComplete="username"
                    />
                  </div>
                </div>
                <div className="auth-field">
                  <label htmlFor="password">MẬT KHẨU</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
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
                      className="auth-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Ẩn' : 'Hiện'}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {showPassword ? (
                          <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
                        ) : (
                          <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                        )}
                      </svg>
                    </button>
                  </div>
                  <div className="auth-field-options">
                    <label className="auth-remember">
                      <input type="checkbox" name="remember" />
                      <span>Ghi nhớ phiên đăng nhập trong 30 ngày.</span>
                    </label>
                    <button type="button" className="auth-forgot">Quên mật khẩu?</button>
                  </div>
                </div>
                {loginError && <p className="auth-error">{loginError}</p>}
                <button type="submit" className="auth-submit-btn" disabled={loginSubmitting}>
                  {loginSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14" /><path d="M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
              <p className="auth-footer-accent">TRUY CẬP HỌC TẬP.</p>
            </div>
          ) : (
            /* Welcome Back - left when register */
            <div className="auth-welcome-section">
              <div className="auth-welcome-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 21h18" />
                  <path d="M3 10h18" />
                  <path d="M5 6l7-3 7 3" />
                  <path d="M4 10v11" />
                  <path d="M20 10v11" />
                  <path d="M8 14v3" />
                  <path d="M12 14v3" />
                  <path d="M16 14v3" />
                </svg>
              </div>
              <h2 className="auth-welcome-title">Chào mừng trở lại!</h2>
              <p className="auth-welcome-desc">Để giữ kết nối với chúng tôi, vui lòng đăng nhập bằng thông tin cá nhân của bạn</p>
              <button type="button" className="auth-cta-outline" onClick={showLogin}>
                ĐĂNG NHẬP
              </button>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className={`auth-panel auth-panel-right ${mode === 'login' ? 'auth-panel-welcome' : 'auth-panel-form'}`}>
          {mode === 'login' ? (
            /* Hello Comrade - right when login */
            <div className="auth-welcome-section">
              <div className="auth-welcome-icon auth-welcome-icon-people">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h2 className="auth-welcome-title">Xin chào, Đồng chí!</h2>
              <span className="auth-welcome-underline" />
              <p className="auth-welcome-desc">Nhập thông tin cá nhân và bắt đầu hành trình cùng chúng tôi trong việc phát triển lý luận.</p>
              <button type="button" className="auth-cta-outline" onClick={showRegister}>
                ĐĂNG KÝ
              </button>
              <p className="auth-footer-copyright">KHO LƯU TRỮ TRUNG TÂM NGHIÊN CỨU CHỦ NGHĨA XÃ HỘI KHOA HỌC © 2024.</p>
            </div>
          ) : (
            /* Create Account form - right when register */
            <div className="auth-form-section">
              <Link to="/" className="auth-brand">
                <span className="auth-brand-icon auth-brand-icon-book">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    <path d="M8 7h8" />
                    <path d="M8 11h8" />
                  </svg>
                </span>
                <span>DỰ ÁN CHỦ NGHĨA XÃ HỘI KHOA HỌC</span>
              </Link>
              <h1 className="auth-title">Tạo tài khoản</h1>

              <button type="button" className="auth-google-btn">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Đăng ký bằng Google
              </button>
              <p className="auth-divider-text">hoặc sử dụng email trường đại học để đăng ký</p>

              <form onSubmit={handleRegister} className="auth-form">
                <div className="auth-field">
                  <label htmlFor="reg-name">Họ và tên</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input id="reg-name" name="name" type="text" placeholder="Nguyễn Văn A" required />
                  </div>
                </div>
                <div className="auth-field">
                  <label htmlFor="reg-email">Email trường đại học</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    <input id="reg-email" name="email" type="email" placeholder="email@truong.edu.vn" required />
                  </div>
                </div>
                <div className="auth-field">
                  <label htmlFor="reg-password">Mật khẩu</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>
                    <input
                      id="reg-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Ẩn' : 'Hiện'}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {showPassword ? (
                          <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
                        ) : (
                          <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                        )}
                      </svg>
                    </button>
                  </div>
                </div>
                {registerError && <p className="auth-error">{registerError}</p>}
                <button type="submit" className="auth-submit-btn" disabled={registerSubmitting}>
                  {registerSubmitting ? 'Đang tạo tài khoản...' : 'ĐĂNG KÝ'}
                </button>
              </form>
              <p className="auth-terms">
                Khi đăng ký, bạn đồng ý với{' '}
                <Link to="/terms" className="auth-terms-link">Điều khoản dịch vụ</Link>
                {' '}và{' '}
                <Link to="/policy" className="auth-terms-link">Chính sách học thuật</Link>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
