import { Layout } from '../components/layout/Layout'

export function ContentPage() {
  return (
    <Layout withSidebar>
      <div>
        <nav
          aria-label="Breadcrumb"
          style={{
            fontSize: 13,
            color: 'var(--color-text-secondary)',
            marginBottom: 8,
          }}
        >
          Mục lục &gt; Chương 5
        </nav>
        <article
          style={{
            borderRadius: 16,
            border: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            padding: 20,
          }}
        >
          <h1
            style={{
              marginTop: 0,
              marginBottom: 12,
              fontSize: '1.5rem',
              fontWeight: 600,
            }}
          >
            Chương 5 - Cơ cấu xã hội - giai cấp và liên minh...
          </h1>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
            Trang nội dung sẽ render Markdown từ API{' '}
            <code>/api/content/pages/&#123;slug&#125;</code>. Phần này sẽ được
            cập nhật với Markdown renderer và Table of Contents.
          </p>
        </article>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 16,
            fontSize: 14,
          }}
        >
          <button
            type="button"
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: '1px solid var(--color-border)',
              backgroundColor: '#ffffff',
              cursor: 'pointer',
            }}
          >
            Có câu hỏi? Hỏi AI →
          </button>
          <button
            type="button"
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: 'none',
              backgroundColor: 'var(--color-success)',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            Đánh dấu đã đọc
          </button>
        </div>
      </div>
    </Layout>
  )
}

