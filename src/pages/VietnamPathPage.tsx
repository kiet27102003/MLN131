import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'

const progressItems = [
  {
    label: 'Vai trò của Đảng',
    value: 100,
    description:
      'Đảng Cộng sản Việt Nam giữ vai trò lãnh đạo toàn diện quá trình xây dựng CNXH.',
  },
  {
    label: 'Kinh tế thị trường định hướng XHCN',
    value: 80,
    description:
      'Kết hợp cơ chế thị trường với định hướng XHCN, bảo đảm mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.',
  },
  {
    label: 'Công bằng và tiến bộ xã hội',
    value: 70,
    description:
      'Gắn kết tăng trưởng kinh tế với thực hiện tiến bộ, công bằng xã hội ngay trong từng bước phát triển.',
  },
] as const

export function VietnamPathPage() {
  return (
    <Layout>
      <section
        aria-labelledby="vietnam-title"
        style={{
          paddingTop: 32,
          paddingBottom: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <header>
          <h1
            id="vietnam-title"
            style={{
              marginTop: 0,
              marginBottom: 8,
              fontSize: '1.75rem',
              fontWeight: 700,
            }}
          >
            Vietnam&apos;s Path to Socialism
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              color: 'var(--color-text-secondary)',
            }}
          >
            Tìm hiểu con đường xây dựng chủ nghĩa xã hội ở Việt Nam trong bối
            cảnh kinh tế thị trường định hướng XHCN.
          </p>
        </header>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1.5fr)',
            gap: 24,
            alignItems: 'flex-start',
          }}
        >
          <Card>
            <h2
              style={{
                marginTop: 0,
                marginBottom: 8,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Con đường xây dựng CNXH ở Việt Nam
            </h2>
            <p
              style={{
                marginTop: 0,
                marginBottom: 8,
                fontSize: 14,
                color: 'var(--color-text-secondary)',
              }}
            >
              Con đường đi lên CNXH ở Việt Nam dựa trên vai trò lãnh đạo của Đảng
              Cộng sản Việt Nam, phát triển kinh tế thị trường định hướng XHCN,
              gắn với mục tiêu công bằng và tiến bộ xã hội.
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                fontSize: 14,
                color: 'var(--color-text-secondary)',
              }}
            >
              <li>🔴 Vai trò của Đảng trong hoạch định đường lối, chiến lược.</li>
              <li>📈 Phát triển kinh tế thị trường gắn với quản lý của Nhà nước.</li>
              <li>⚖️ Thực hiện công bằng, an sinh xã hội, nâng cao đời sống nhân dân.</li>
            </ul>
          </Card>

          <Card>
            <h2
              style={{
                marginTop: 0,
                marginBottom: 8,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Infographic – Tiến trình xây dựng CNXH
            </h2>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {progressItems.map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 4,
                      fontSize: 13,
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        fontSize: 12,
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {item.value}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: 'var(--color-surface-alt)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${item.value}%`,
                        height: '100%',
                        borderRadius: 999,
                        background:
                          'linear-gradient(90deg, var(--color-primary), var(--color-primary-hover))',
                        transition: 'width 0.6s ease-out',
                      }}
                    />
                  </div>
                  <p
                    style={{
                      marginTop: 4,
                      marginBottom: 0,
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h2
            style={{
              marginTop: 0,
              marginBottom: 8,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            Nhân vật quan trọng
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: 4,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            🇻🇳 <strong>Hồ Chí Minh</strong> – Người tìm ra con đường giải phóng
            dân tộc gắn với chủ nghĩa xã hội, đặt nền tảng tư tưởng cho đường
            lối cách mạng Việt Nam.
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              color: 'var(--color-text-secondary)',
            }}
          >
            Tư tưởng Hồ Chí Minh về độc lập dân tộc gắn liền với CNXH, về Nhà
            nước của dân, do dân và vì dân, là kim chỉ nam cho con đường Việt
            Nam đi lên CNXH trong thời kỳ mới.
          </p>
        </Card>
      </section>
    </Layout>
  )
}

