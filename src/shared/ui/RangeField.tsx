import { useId } from 'react'

type RangeFieldProps = {
  displayValue: string
  hint?: string
  label: string
  max: number
  min: number
  onChange: (value: number) => void
  step: number
  value: number
}

export function RangeField({
  displayValue,
  hint,
  label,
  max,
  min,
  onChange,
  step,
  value,
}: RangeFieldProps) {
  const id = useId()

  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <div className="slider-value">{displayValue}</div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      {hint ? <small className="field-hint">{hint}</small> : null}
    </label>
  )
}
