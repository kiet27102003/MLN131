import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'

export function DashboardPage() {
  return (
    <Layout withSidebar>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div>
          <h1
            style={{
              marginTop: 0,
              marginBottom: 4,
              fontSize: '1.5rem',
              fontWeight: 600,
            }}
          >
            Chào bạn!
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Tiếp tục học chương 5 hoặc khám phá các công cụ hỗ trợ học tập.
          </p>
        </div>

        <Card>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 16,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: 4,
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                Chương 5: Cơ cấu xã hội - giai cấp và liên minh...
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: 'var(--color-text-secondary)',
                }}
              >
                Tiếp tục đọc nội dung hoặc đặt câu hỏi với AI.
              </p>
            </div>
            <button
              type="button"
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                border: 'none',
                backgroundColor: 'var(--color-primary)',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Đọc tiếp →
            </button>
          </div>
        </Card>
      </div>
    </Layout>
  )
}

