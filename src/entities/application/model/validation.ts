import { LOAN_AMOUNT_RANGE, LOAN_TERM_RANGE } from './constants.ts'
import { isPhoneComplete } from '../../../shared/lib/phone.ts'
import type {
  AddressStepErrors,
  ApplicationFormValues,
  LoanStepErrors,
  PersonalStepErrors,
} from '../../../types/forms.ts'

export function validatePersonalStep(values: ApplicationFormValues): PersonalStepErrors {
  const errors: PersonalStepErrors = {}

  if (!isPhoneComplete(values.phone)) {
    errors.phone = 'Введите телефон в формате 0XXX XXX XXX.'
  }

  if (!values.firstName.trim()) {
    errors.firstName = 'Введите имя.'
  }

  if (!values.lastName.trim()) {
    errors.lastName = 'Введите фамилию.'
  }

  if (!values.gender) {
    errors.gender = 'Выберите пол.'
  }

  return errors
}

export function validateAddressStep(values: ApplicationFormValues): AddressStepErrors {
  const errors: AddressStepErrors = {}

  if (!values.workplace) {
    errors.workplace = 'Выберите место работы.'
  }

  if (!values.address.trim()) {
    errors.address = 'Введите адрес проживания.'
  }

  return errors
}

export function validateLoanStep(values: ApplicationFormValues): LoanStepErrors {
  if (values.loanAmount < LOAN_AMOUNT_RANGE.min || values.loanAmount > LOAN_AMOUNT_RANGE.max) {
    return 'Сумма займа должна быть в диапазоне от $200 до $1000.'
  }

  if (values.loanTerm < LOAN_TERM_RANGE.min || values.loanTerm > LOAN_TERM_RANGE.max) {
    return 'Срок займа должен быть в диапазоне от 10 до 30 дней.'
  }

  return ''
}
