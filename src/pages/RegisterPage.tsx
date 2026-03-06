import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

export function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    // TODO: gọi API POST /api/auth/register
    setTimeout(() => {
      setIsSubmitting(false)
    }, 800)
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
            Đăng ký
          </h1>
          <p
            style={{
              marginTop: 0,
              marginBottom: 20,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Tạo tài khoản để bắt đầu học MLN131.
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
            <Input label="Họ tên" required />
            <Input
              label="Email"
              type="email"
              required
              placeholder="nhap.email@truong.edu.vn"
            />
            <Input label="Mật khẩu" type="password" required />
            <Input label="Xác nhận mật khẩu" type="password" required />
            <Input label="Tuổi (tuỳ chọn)" type="number" />
            <Input label="Số điện thoại (tuỳ chọn)" type="tel" />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Đang tạo tài khoản...' : 'Đăng ký'}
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
            Đã có tài khoản?{' '}
            <Link
              to="/login"
              style={{
                color: 'var(--color-primary)',
                fontWeight: 500,
              }}
            >
              Đăng nhập
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  )
}

