import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, id, ...props }: InputProps) {
  const inputId = id ?? (label ? label.replace(/\s+/g, '-').toLowerCase() : undefined)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontWeight: 500,
            color: 'var(--color-text-primary)',
          }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        {...props}
        style={{
          padding: '8px 12px',
          borderRadius: 8,
          border: `1px solid ${error ? 'var(--color-error)' : 'var(--color-border)'}`,
          fontSize: 14,
          outline: 'none',
        }}
      />
      {error && (
        <span
          style={{
            fontSize: 12,
            color: 'var(--color-error)',
          }}
        >
          {error}
        </span>
      )}
    </div>
  )
}

