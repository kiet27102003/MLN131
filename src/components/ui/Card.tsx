import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
}

export function Card({ children }: CardProps) {
  return (
    <div
      style={{
        borderRadius: 16,
        border: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-surface)',
        padding: 20,
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06)',
      }}
    >
      {children}
    </div>
  )
}

