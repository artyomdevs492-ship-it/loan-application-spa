import { useId, type InputHTMLAttributes } from 'react'
import { classNames } from '../lib/classNames.ts'

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'children'> & {
  error?: string
  hint?: string
  label: string
}

export function TextField({
  className,
  error,
  hint,
  label,
  type = 'text',
  ...props
}: TextFieldProps) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined

  return (
    <label className={classNames('field', className)} htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...props}
      />
      {hint ? (
        <small id={hintId} className="field-hint">
          {hint}
        </small>
      ) : null}
      {error ? (
        <small id={errorId} className="field-error">
          {error}
        </small>
      ) : null}
    </label>
  )
}
