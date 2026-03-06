import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { authStore } from '../../stores/authStore'

const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/introduction', label: 'Lý thuyết & Nhà sáng lập' },
  { to: '/key-concepts', label: 'Khái niệm chính' },
  { to: '/vietnam-path', label: 'Ảnh hưởng' },
  { to: '/timeline', label: 'Tài liệu' },
  { to: '/chat', label: 'Hỏi AI' },
] as const

function getInitials(name?: string | null, email?: string) {
  if (name?.trim()) {
    return name
      .trim()
      .split(/\s+/)
      .map((s) => s[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }
  if (email) {
    return email.slice(0, 2).toUpperCase()
  }
  return 'U'
}

export function Header() {
  const { isLoggedIn, user } = useAuth()
  const location = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="content-header">
      <div
        className="app-container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          gap: 24,
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontWeight: 600,
            fontSize: '1.125rem',
            color: '#1f2937',
            textDecoration: 'none',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#b91c1c',
              color: '#fff',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </span>
          <span>Chủ nghĩa xã hội khoa học</span>
        </Link>

        <nav
          aria-label="Main"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 14,
          }}
        >
          {navLinks.map(({ to, label }) => {
            const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
            return (
              <Link
                key={to + label}
                to={to}
                className={isActive ? 'content-nav-active' : ''}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  color: isActive ? '#b91c1c' : '#111827',
                  textDecoration: 'none',
                  fontWeight: 500,
                  borderBottom: isActive ? '2px solid #b91c1c' : '2px solid transparent',
                }}
              >
                {label}
              </Link>
            )
          })}

          {isLoggedIn ? (
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '2px solid var(--color-border)',
                  background:
                    'linear-gradient(135deg, var(--color-primary-hover), var(--color-primary))',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {getInitials(user?.name, user?.email)}
              </button>
              {dropdownOpen && (
                <div
                  role="menu"
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 4,
                    minWidth: 160,
                    padding: 8,
                    borderRadius: 12,
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                >
                  {user?.name && (
                    <div
                      style={{
                        padding: '8px 12px',
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--color-text-primary)',
                        borderBottom: '1px solid var(--color-border)',
                        marginBottom: 4,
                      }}
                    >
                      {user.name}
                    </div>
                  )}
                  <Link
                    to="/dashboard"
                    role="menuitem"
                    style={{
                      display: 'block',
                      padding: '8px 12px',
                      fontSize: 14,
                      color: 'var(--color-text-secondary)',
                      textDecoration: 'none',
                      borderRadius: 8,
                    }}
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      authStore.clearAuth()
                      setDropdownOpen(false)
                    }}
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      fontSize: 14,
                      color: 'var(--color-error)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      borderRadius: 8,
                    }}
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              style={{
                marginLeft: 8,
                padding: '10px 20px',
                borderRadius: 10,
                backgroundColor: '#b91c1c',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: 14,
                textDecoration: 'none',
              }}
            >
              Đăng nhập
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
