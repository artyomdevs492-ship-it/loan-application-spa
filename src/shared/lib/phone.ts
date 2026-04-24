import { PHONE_DIGITS_COUNT } from '../../entities/application/model/constants.ts'

export function formatPhoneInput(value: string) {
  let digits = value.replace(/\D/g, '')

  if (!digits) {
    return ''
  }

  if (!digits.startsWith('0')) {
    digits = `0${digits}`
  }

  digits = digits.slice(0, PHONE_DIGITS_COUNT)

  const firstBlock = digits.slice(0, 4)
  const secondBlock = digits.slice(4, 7)
  const thirdBlock = digits.slice(7, 10)

  return [firstBlock, secondBlock, thirdBlock].filter(Boolean).join(' ')
}

export function isPhoneComplete(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === PHONE_DIGITS_COUNT && digits.startsWith('0')
}
