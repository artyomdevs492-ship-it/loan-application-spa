import type { PropsWithChildren } from 'react'
import { classNames } from '../lib/classNames.ts'

type StatusBannerProps = PropsWithChildren<{
  variant: 'error' | 'success'
}>

export function StatusBanner({ children, variant }: StatusBannerProps) {
  return (
    <p
      className={classNames(
        'status-banner',
        variant === 'error' && 'status-banner-error',
        variant === 'success' && 'status-banner-success',
      )}
    >
      {children}
    </p>
  )
}
