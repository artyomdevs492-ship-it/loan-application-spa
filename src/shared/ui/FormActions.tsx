import type { PropsWithChildren } from 'react'
import { classNames } from '../lib/classNames.ts'

type FormActionsProps = PropsWithChildren<{
  align?: 'between' | 'end'
}>

export function FormActions({ align = 'between', children }: FormActionsProps) {
  return (
    <div
      className={classNames(
        'form-actions',
        align === 'end' && 'form-actions-end',
      )}
    >
      {children}
    </div>
  )
}
