import { Layout } from '../components/layout/Layout'
import { Card } from '../components/ui/Card'

const concepts = [
  {
    title: 'Class Struggle',
    subtitle: 'Đấu tranh giai cấp',
    description: 'Xung đột giữa các giai cấp trong xã hội quanh vấn đề lợi ích kinh tế, chính trị và quyền lực.',
  },
  {
    title: 'Working Class Mission',
    subtitle: 'Sứ mệnh lịch sử của giai cấp công nhân',
    description:
      'Giai cấp công nhân là lực lượng lãnh đạo cuộc đấu tranh xóa bỏ chủ nghĩa tư bản và xây dựng chủ nghĩa xã hội.',
  },
  {
    title: 'Socialist Democracy',
    subtitle: 'Dân chủ xã hội chủ nghĩa',
    description:
      'Hình thức dân chủ mới dựa trên quyền lực thuộc về nhân dân lao động, gắn với chế độ công hữu về tư liệu sản xuất chủ yếu.',
  },
  {
    title: 'Transition Period',
    subtitle: 'Thời kỳ quá độ lên CNXH',
    description:
      'Giai đoạn lịch sử chuyển từ chủ nghĩa tư bản (hoặc xã hội tiền tư bản) sang chủ nghĩa xã hội, tồn tại đan xen nhiều yếu tố cũ và mới.',
  },
] as const

export function KeyConceptsPage() {
  return (
    <Layout>
      <section
        aria-labelledby="concepts-title"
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
            id="concepts-title"
            style={{
              marginTop: 0,
              marginBottom: 8,
              fontSize: '1.75rem',
              fontWeight: 700,
            }}
          >
            Các khái niệm cốt lõi
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              color: 'var(--color-text-secondary)',
            }}
          >
            Nắm vững bốn khái niệm trung tâm của chủ nghĩa xã hội khoa học.
          </p>
        </header>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 20,
          }}
        >
          {concepts.map((c) => (
            <Card key={c.title}>
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: 4,
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                {c.title}
              </h2>
              <p
                style={{
                  marginTop: 0,
                  marginBottom: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'var(--color-primary)',
                }}
              >
                {c.subtitle}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: 'var(--color-text-secondary)',
                }}
              >
                {c.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </Layout>
  )
}

