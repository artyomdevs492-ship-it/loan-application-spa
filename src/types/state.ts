import type { DummyJsonCreateProductResponse } from './api.ts'
import type { ApplicationFormValues } from './forms.ts'

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'
export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

export type ConfirmationPayload = Pick<
  ApplicationFormValues,
  'firstName' | 'lastName' | 'loanAmount' | 'loanTerm'
>

export type AsyncCollectionState<T> = {
  data: T
  error: string | null
  status: AsyncStatus
}

export type SubmissionState = {
  error: string | null
  result: DummyJsonCreateProductResponse | null
  status: SubmissionStatus
}

export type ApplicationState = {
  confirmation: ConfirmationPayload | null
  form: ApplicationFormValues
  submission: SubmissionState
  workplaces: AsyncCollectionState<string[]>
}
