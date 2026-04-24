import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import { classNames } from '../lib/classNames.ts'

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost'
  }
>

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(
        'button',
        variant === 'primary' && 'button-primary',
        variant === 'secondary' && 'button-secondary',
        variant === 'ghost' && 'button-ghost',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
