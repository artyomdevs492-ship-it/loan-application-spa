export type Gender = '' | 'male' | 'female'
export type FormStep = 'personal' | 'address' | 'loan'

export type ApplicationFormValues = {
  address: string
  firstName: string
  gender: Gender
  lastName: string
  loanAmount: number
  loanTerm: number
  phone: string
  workplace: string
}

export type ApplicationFieldName = keyof ApplicationFormValues

export type FormErrors<FieldName extends string> = Partial<Record<FieldName, string>>

export type PersonalStepErrors = FormErrors<'phone' | 'firstName' | 'lastName' | 'gender'>
export type AddressStepErrors = FormErrors<'workplace' | 'address'>
export type LoanStepErrors = string
