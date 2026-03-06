import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

interface LayoutProps {
  children: ReactNode
  withSidebar?: boolean
  hideFooter?: boolean
}

export function Layout({ children, withSidebar = false, hideFooter = false }: LayoutProps) {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <div
          className="app-container"
          style={{
            display: 'flex',
            alignItems: 'stretch',
            gap: 24,
            paddingTop: 24,
            paddingBottom: 32,
          }}
        >
          {withSidebar && (
            <div
              style={{
                display: 'none',
              }}
            >
              {/* Placeholder for mobile sidebar toggle in the future */}
            </div>
          )}
          {withSidebar ? (
            <>
              <Sidebar />
              <section
                aria-label="Nội dung chính"
                style={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                {children}
              </section>
            </>
          ) : (
            <section
              aria-label="Nội dung chính"
              style={{
                width: '100%',
              }}
            >
              {children}
            </section>
          )}
        </div>
      </main>
      {!hideFooter && (
      <footer className="content-footer">
        <div
          className="app-container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 20,
            paddingBottom: 20,
          }}
        >
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontWeight: 600,
              fontSize: '1rem',
              color: '#1f2937',
              textDecoration: 'none',
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#b91c1c',
                color: '#fff',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            <span>Dự án Chủ nghĩa xã hội khoa học</span>
          </Link>
          <span style={{ fontSize: 13, color: '#6b7280' }}>
            Module giáo dục đại học. Chỉ dùng cho mục đích học thuật.
          </span>
        </div>
      </footer>
      )}
    </div>
  )
}

