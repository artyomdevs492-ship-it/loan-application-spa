type FormHeaderProps = {
  description: string
  stepLabel: string
  title: string
}

export function FormHeader({ description, stepLabel, title }: FormHeaderProps) {
  return (
    <div className="card-header">
      <p className="eyebrow">{stepLabel}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
