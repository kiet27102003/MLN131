import { Link, NavLink } from 'react-router-dom'

const linkStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 12px',
  borderRadius: 8,
  fontSize: 14,
  color: 'var(--color-text-secondary)',
}

const activeLinkStyle: React.CSSProperties = {
  ...linkStyle,
  backgroundColor: 'var(--color-surface-alt)',
  color: 'var(--color-primary)',
  fontWeight: 500,
}

export function Sidebar() {
  return (
    <aside
      aria-label="Mục lục"
      style={{
        width: 240,
        flexShrink: 0,
        borderRight: '1px solid var(--color-border)',
        padding: '16px 12px',
        backgroundColor: 'var(--color-surface)',
      }}
    >
      <div
        style={{
          marginBottom: 16,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
          color: 'var(--color-text-secondary)',
        }}
      >
        Điều hướng
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <NavLink
          to="/dashboard"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          <span>📚</span>
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/chat"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          <span>🤖</span>
          <span>Chat AI</span>
        </NavLink>
        <NavLink
          to="/quiz"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          <span>📝</span>
          <span>Câu hỏi ôn tập</span>
        </NavLink>
        <div
          style={{
            marginTop: 16,
            marginBottom: 4,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            color: 'var(--color-text-secondary)',
          }}
        >
          Admin
        </div>
        <NavLink
          to="/admin"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          <span>📈</span>
          <span>Thống kê</span>
        </NavLink>
        <NavLink
          to="/admin/users"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          <span>👥</span>
          <span>Người dùng</span>
        </NavLink>
        <Link
          to="/"
          style={{
            ...linkStyle,
            marginTop: 16,
            fontSize: 13,
            color: 'var(--color-text-secondary)',
          }}
        >
          ← Về trang chủ
        </Link>
      </nav>
    </aside>
  )
}

