import { Layout } from '../../components/layout/Layout'
import { Card } from '../../components/ui/Card'

export function AdminDashboard() {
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
            Admin Dashboard
          </h1>
          <p
            style={{
              marginTop: 0,
              marginBottom: 0,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Thống kê realtime về người dùng và hoạt động học tập.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 16,
          }}
        >
          <Card>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              Online
            </div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>12</div>
          </Card>
          <Card>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              Hôm nay
            </div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>156</div>
          </Card>
          <Card>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              Sessions
            </div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>89</div>
          </Card>
          <Card>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              PageViews
            </div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>342</div>
          </Card>
        </div>

        <Card>
          <h2
            style={{
              marginTop: 0,
              marginBottom: 12,
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            Visitors over time
          </h2>
          <div
            style={{
              height: 220,
              borderRadius: 12,
              background:
                'repeating-linear-gradient(to right, #f1f5f9, #f1f5f9 1px, transparent 1px, transparent 16px)',
            }}
          />
        </Card>
      </div>
    </Layout>
  )
}

