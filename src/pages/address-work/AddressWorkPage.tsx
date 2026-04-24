import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validateAddressStep } from '../../entities/application/model/validation.ts'
import { AddressWorkForm } from '../../features/address-work-form/ui/AddressWorkForm.tsx'
import { useApplicationStore } from '../../hooks/useApplicationStore.ts'
import { useStepAccessGuard } from '../../hooks/useStepAccessGuard.ts'
import { APP_ROUTES } from '../../shared/constants/routes.ts'
import type { AddressStepErrors } from '../../types/forms.ts'

export function AddressWorkPage() {
  const navigate = useNavigate()
  const {
    actions: { loadWorkplaces, updateField },
    state: { form, workplaces },
  } = useApplicationStore()
  const [errors, setErrors] = useState<AddressStepErrors>({})
  const isAllowed = useStepAccessGuard('address', APP_ROUTES.personal)

  useEffect(() => {
    if (isAllowed) {
      void loadWorkplaces()
    }
  }, [isAllowed, loadWorkplaces])

  function handleNext() {
    const nextErrors = validateAddressStep(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      navigate(APP_ROUTES.loan)
    }
  }

  return (
    <AddressWorkForm
      errors={errors}
      isLoadingWorkplaces={workplaces.status === 'loading'}
      onAddressChange={(value) => {
        updateField('address', value)
        setErrors((currentErrors) => ({ ...currentErrors, address: undefined }))
      }}
      onBack={() => navigate(APP_ROUTES.personal)}
      onNext={handleNext}
      onReloadWorkplaces={() => {
        void loadWorkplaces()
      }}
      onWorkplaceChange={(value) => {
        updateField('workplace', value)
        setErrors((currentErrors) => ({ ...currentErrors, workplace: undefined }))
      }}
      values={form}
      workplaceLoadError={workplaces.error}
      workplaces={workplaces.data}
    />
  )
}
