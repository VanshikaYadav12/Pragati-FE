import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { cx } from '../../lib/cx'

export type ButtonVariant = 'primary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-b from-brand-500 to-brand-700 text-cream-50 shadow-soft hover:from-brand-600 hover:to-brand-800',
  outline:
    'border border-brand-200 bg-transparent text-brand-700 hover:bg-brand-50',
  ghost: 'bg-transparent text-brand-700 hover:bg-brand-50',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-[15px]',
}

type ButtonOwnProps<E extends ElementType> = {
  variant?: ButtonVariant
  size?: ButtonSize
  as?: E
  className?: string
  children?: ReactNode
}

export type ButtonProps<E extends ElementType = 'button'> =
  ButtonOwnProps<E> & Omit<ComponentPropsWithoutRef<E>, keyof ButtonOwnProps<E>>

export default function Button<E extends ElementType = 'button'>({
  variant = 'primary',
  size = 'md',
  as,
  className = '',
  children,
  ...rest
}: ButtonProps<E>) {
  const Tag = (as ?? 'button') as ElementType
  return (
    <Tag
      className={cx(
        'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md font-medium tracking-wide uppercase transition-[transform,box-shadow,background-color,color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 disabled:pointer-events-none disabled:opacity-60',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
