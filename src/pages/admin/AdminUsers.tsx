import { Layout } from '../../components/layout/Layout'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

export function AdminUsers() {
  return (
    <Layout withSidebar>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: 4,
            fontSize: '1.5rem',
            fontWeight: 600,
          }}
        >
          Quản lý người dùng
        </h1>

        <Card>
          <form
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-end',
              marginBottom: 16,
            }}
          >
            <div style={{ flex: 1 }}>
              <Input
                label="Tìm kiếm"
                placeholder="Email, tên..."
                type="search"
              />
            </div>
            <Button size="sm">Lọc</Button>
          </form>

          <div
            style={{
              overflowX: 'auto',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 14,
              }}
            >
              <thead>
                <tr
                  style={{
                    textAlign: 'left',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <th style={{ padding: '8px 8px' }}>Email</th>
                  <th style={{ padding: '8px 8px' }}>Tên</th>
                  <th style={{ padding: '8px 8px' }}>Vai trò</th>
                  <th style={{ padding: '8px 8px' }}>Trạng thái</th>
                  <th style={{ padding: '8px 8px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <td style={{ padding: '8px 8px' }}>user@test.com</td>
                  <td style={{ padding: '8px 8px' }}>Nguyễn A</td>
                  <td style={{ padding: '8px 8px' }}>Viewer</td>
                  <td style={{ padding: '8px 8px', color: 'var(--color-success)' }}>
                    Hoạt động
                  </td>
                  <td style={{ padding: '8px 8px' }}>
                    <Button size="sm" variant="ghost">
                      Sửa
                    </Button>
                    <Button size="sm" variant="ghost">
                      Vô hiệu hóa
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 8px' }}>admin@example.com</td>
                  <td style={{ padding: '8px 8px' }}>Admin</td>
                  <td style={{ padding: '8px 8px' }}>Admin</td>
                  <td style={{ padding: '8px 8px', color: 'var(--color-success)' }}>
                    Hoạt động
                  </td>
                  <td style={{ padding: '8px 8px' }}>-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  )
}

