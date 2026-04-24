import type { ApplicationFormValues } from '../../../types/forms.ts'

export const PHONE_MASK_PLACEHOLDER = '0XXX XXX XXX'
export const PHONE_DIGITS_COUNT = 10
export const WORKPLACES_STORAGE_KEY = 'loan-application-workplaces'

export const LOAN_AMOUNT_RANGE = {
  min: 200,
  max: 1000,
  step: 100,
} as const

export const LOAN_TERM_RANGE = {
  min: 10,
  max: 30,
  step: 1,
} as const

export const defaultApplicationForm: ApplicationFormValues = {
  phone: '',
  firstName: '',
  lastName: '',
  gender: '',
  workplace: '',
  address: '',
  loanAmount: 500,
  loanTerm: 15,
}

export const GENDER_OPTIONS = [
  { label: 'Мужской', value: 'male' },
  { label: 'Женский', value: 'female' },
] as const
