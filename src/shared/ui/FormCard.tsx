import type { PropsWithChildren } from 'react'

export function FormCard({ children }: PropsWithChildren) {
  return <section className="form-card">{children}</section>
}
