import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validatePersonalStep } from '../../entities/application/model/validation.ts'
import { PersonalInfoForm } from '../../features/personal-info-form/ui/PersonalInfoForm.tsx'
import { useApplicationStore } from '../../hooks/useApplicationStore.ts'
import { APP_ROUTES } from '../../shared/constants/routes.ts'
import { formatPhoneInput } from '../../shared/lib/phone.ts'
import type { Gender, PersonalStepErrors } from '../../types/forms.ts'

export function PersonalInfoPage() {
  const navigate = useNavigate()
  const {
    actions: { updateField },
    state: { form },
  } = useApplicationStore()
  const [errors, setErrors] = useState<PersonalStepErrors>({})

  function handleNext() {
    const nextErrors = validatePersonalStep(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      navigate(APP_ROUTES.address)
    }
  }

  return (
    <PersonalInfoForm
      errors={errors}
      onFirstNameChange={(value) => {
        updateField('firstName', value)
        setErrors((currentErrors) => ({ ...currentErrors, firstName: undefined }))
      }}
      onGenderChange={(value: Gender) => {
        updateField('gender', value)
        setErrors((currentErrors) => ({ ...currentErrors, gender: undefined }))
      }}
      onLastNameChange={(value) => {
        updateField('lastName', value)
        setErrors((currentErrors) => ({ ...currentErrors, lastName: undefined }))
      }}
      onNext={handleNext}
      onPhoneChange={(value) => {
        updateField('phone', formatPhoneInput(value))
        setErrors((currentErrors) => ({ ...currentErrors, phone: undefined }))
      }}
      values={form}
    />
  )
}
