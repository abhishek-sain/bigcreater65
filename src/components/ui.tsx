import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-cyan-300/90 uppercase">
      {children}
    </p>
  )
}

type ButtonProps = {
  children: ReactNode
  href?: string
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}

const buttonStyles = {
  primary:
    'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20 hover:shadow-cyan-400/30 hover:-translate-y-0.5',
  secondary:
    'glass-border bg-white/5 text-white hover:bg-white/10 hover:-translate-y-0.5',
  ghost: 'text-white/80 hover:text-white',
}

export function Button({ children, href, to, variant = 'primary', className = '', onClick, type = 'button' }: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${buttonStyles[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }
  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a href={href} className={classes} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  description?: string
  light?: boolean
  align?: 'left' | 'center'
}) {
  return (
    <div className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-12`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`text-3xl sm:text-4xl font-bold ${light ? 'text-[#0b1324]' : 'text-white'}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg ${light ? 'text-slate-600' : 'text-[var(--color-muted)]'}`}>{description}</p>
      )}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`glass-border rounded-2xl bg-[var(--color-card)] p-6 transition-transform duration-300 hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="glass-border inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[var(--color-muted)]">
      {children}
    </span>
  )
}
