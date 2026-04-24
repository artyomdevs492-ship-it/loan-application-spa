import type { ApplicationFormValues, FormStep } from '../../../types/forms.ts'
import type { ConfirmationPayload } from '../../../types/state.ts'
import { validateAddressStep, validatePersonalStep } from './validation.ts'

export function getApplicantName(form: ApplicationFormValues) {
  return [form.lastName, form.firstName].filter(Boolean).join(' ')
}

export function isPersonalStepComplete(form: ApplicationFormValues) {
  return Object.keys(validatePersonalStep(form)).length === 0
}

export function isAddressStepComplete(form: ApplicationFormValues) {
  return Object.keys(validateAddressStep(form)).length === 0
}

export function canAccessStep(step: FormStep, form: ApplicationFormValues) {
  if (step === 'personal') {
    return true
  }

  if (step === 'address') {
    return isPersonalStepComplete(form)
  }

  return isPersonalStepComplete(form) && isAddressStepComplete(form)
}

export function getApprovalMessage(confirmation: ConfirmationPayload) {
  return `Поздравляем, ${confirmation.lastName} ${confirmation.firstName}. Вам одобрена $${confirmation.loanAmount} на ${confirmation.loanTerm} дней.`
}
