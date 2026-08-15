import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-surface-border bg-surface-card shadow-card transition-shadow hover:shadow-card-hover dark:border-slate-700 dark:bg-slate-800/80 dark:shadow-none dark:hover:shadow-none ${className}`}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: CardProps) {
  return <div className={`border-b border-slate-100 px-5 py-4 dark:border-slate-700 ${className}`}>{children}</div>
}

export function CardBody({ children, className = '' }: CardProps) {
  return <div className={`p-5 ${className}`}>{children}</div>
}

interface BadgeProps {
  children: ReactNode
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
}

const badgeStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-0',
  warning: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:ring-0',
  danger: 'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/40 dark:text-red-300 dark:ring-0',
  info: 'bg-royal-50 text-royal-700 ring-1 ring-royal-200 dark:bg-blue-900/40 dark:text-blue-300 dark:ring-0',
  neutral: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:ring-0',
}

export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles[variant]}`}>
      {children}
    </span>
  )
}

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const buttonStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-gradient-to-l from-royal-600 to-brand-600 text-white shadow-sm hover:from-royal-700 hover:to-brand-700 dark:from-brand-500 dark:to-brand-600 dark:hover:from-brand-600 dark:hover:to-brand-700',
  secondary:
    'border border-surface-border bg-white text-slate-700 shadow-card hover:border-royal-200 hover:bg-royal-50/50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
  ghost: 'text-slate-600 hover:bg-royal-50 hover:text-royal-700 dark:text-slate-300 dark:hover:bg-slate-700/50',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 ${buttonStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </button>
  )
}

interface MetricCardProps {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: ReactNode
}

export function MetricCard({ label, value, change, trend, icon }: MetricCardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-emerald-600 dark:text-emerald-400'
      : trend === 'down'
        ? 'text-red-600 dark:text-red-400'
        : 'text-slate-500 dark:text-slate-400'

  return (
    <Card>
      <CardBody>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
            <p className={`mt-1 text-xs font-medium ${trendColor}`}>{change}</p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-royal-50 to-brand-50 p-3 text-royal-600 ring-1 ring-royal-100 dark:bg-brand-900/30 dark:text-brand-400 dark:ring-0">
            {icon}
          </div>
        </div>
      </CardBody>
    </Card>
  )
}
