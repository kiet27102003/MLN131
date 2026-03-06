import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { authStore } from '../stores/authStore'

export function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)
    const form = event.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value
    const password = (form.elements.namedItem('password') as HTMLInputElement)?.value

    try {
      // TODO: thay bằng POST /api/auth/login
      // const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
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
    <Layout>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 56,
          paddingBottom: 56,
        }}
      >
        <Card>
          <h1
            style={{
              marginTop: 0,
              marginBottom: 4,
              fontSize: '1.5rem',
              fontWeight: 600,
            }}
          >
            Đăng nhập
          </h1>
          <p
            style={{
              marginTop: 0,
              marginBottom: 20,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Truy cập MLN131 để tiếp tục lộ trình học của bạn.
          </p>
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              minWidth: 320,
            }}
          >
            <Input
              name="email"
              label="Email hoặc tên đăng nhập"
              type="email"
              required
              placeholder="nhap.email@truong.edu.vn"
            />
            <Input name="password" label="Mật khẩu" type="password" required />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 13,
                color: 'var(--color-text-secondary)',
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" />
                <span>Ghi nhớ đăng nhập</span>
              </label>
              <button
                type="button"
                style={{
                  border: 'none',
                  background: 'none',
                  padding: 0,
                  margin: 0,
                  fontSize: 13,
                  color: 'var(--color-primary)',
                  cursor: 'pointer',
                }}
              >
                Quên mật khẩu?
              </button>
            </div>
            {error && (
              <p style={{ margin: 0, fontSize: 13, color: 'var(--color-error)' }}>
                {error}
              </p>
            )}
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </form>
          <p
            style={{
              marginTop: 16,
              marginBottom: 0,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Chưa có tài khoản?{' '}
            <Link
              to="/register"
              style={{
                color: 'var(--color-primary)',
                fontWeight: 500,
              }}
            >
              Đăng ký
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  )
}

