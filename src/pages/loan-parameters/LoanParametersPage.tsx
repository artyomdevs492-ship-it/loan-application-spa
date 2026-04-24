import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validateLoanStep } from '../../entities/application/model/validation.ts'
import { LoanParametersForm } from '../../features/loan-parameters-form/ui/LoanParametersForm.tsx'
import { useApplicationStore } from '../../hooks/useApplicationStore.ts'
import { useStepAccessGuard } from '../../hooks/useStepAccessGuard.ts'
import { APP_ROUTES } from '../../shared/constants/routes.ts'

export function LoanParametersPage() {
  const navigate = useNavigate()
  const {
    actions: { submitApplication, updateField },
    state: { form, submission },
  } = useApplicationStore()
  const [validationError, setValidationError] = useState('')

  useStepAccessGuard('loan', APP_ROUTES.address)

  async function handleSubmit() {
    const nextError = validateLoanStep(form)

    if (nextError) {
      setValidationError(nextError)
      return
    }

    setValidationError('')
    await submitApplication()
  }

  return (
    <LoanParametersForm
      isSubmitting={submission.status === 'submitting'}
      onAmountChange={(value) => {
        updateField('loanAmount', value)
        setValidationError('')
      }}
      onBack={() => navigate(APP_ROUTES.address)}
      onSubmit={() => {
        void handleSubmit()
      }}
      onTermChange={(value) => {
        updateField('loanTerm', value)
        setValidationError('')
      }}
      requestError={submission.error}
      result={submission.result}
      validationError={validationError}
      values={form}
    />
  )
}
