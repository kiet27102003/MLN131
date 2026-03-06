import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'md' | 'sm'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  style,
  ...props
}: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    borderRadius: 999,
    border: '1px solid transparent',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: size === 'sm' ? '6px 12px' : '10px 18px',
  }

  let variantStyle: React.CSSProperties

  if (variant === 'outline') {
    variantStyle = {
      backgroundColor: '#ffffff',
      borderColor: 'var(--color-border)',
      color: 'var(--color-text-primary)',
    }
  } else if (variant === 'ghost') {
    variantStyle = {
      backgroundColor: 'transparent',
      color: 'var(--color-text-secondary)',
    }
  } else {
    variantStyle = {
      backgroundColor: 'var(--color-primary)',
      color: '#ffffff',
    }
  }

  return (
    <button
      type={props.type ?? 'button'}
      style={{ ...baseStyle, ...variantStyle, ...style }}
      {...props}
    >
      {children}
    </button>
  )
}

