import { LOAN_AMOUNT_RANGE, LOAN_TERM_RANGE } from '../../../entities/application/model/constants.ts'
import { Button } from '../../../shared/ui/Button.tsx'
import { FormActions } from '../../../shared/ui/FormActions.tsx'
import { FormCard } from '../../../shared/ui/FormCard.tsx'
import { FormHeader } from '../../../shared/ui/FormHeader.tsx'
import { RangeField } from '../../../shared/ui/RangeField.tsx'
import { StatusBanner } from '../../../shared/ui/StatusBanner.tsx'
import type { ApplicationFormValues } from '../../../types/forms.ts'
import type { DummyJsonCreateProductResponse } from '../../../types/api.ts'

type LoanParametersFormProps = {
  isSubmitting: boolean
  onAmountChange: (value: number) => void
  onBack: () => void
  onSubmit: () => void
  onTermChange: (value: number) => void
  requestError: string | null
  result: DummyJsonCreateProductResponse | null
  validationError: string
  values: ApplicationFormValues
}

export function LoanParametersForm({
  isSubmitting,
  onAmountChange,
  onBack,
  onSubmit,
  onTermChange,
  requestError,
  result,
  validationError,
  values,
}: LoanParametersFormProps) {
  return (
    <FormCard>
      <FormHeader
        stepLabel="Шаг 3 из 3"
        title="Параметры займа"
        description="Настройте сумму и срок займа, затем отправьте тестовую заявку на сервер."
      />

      <div className="slider-group">
        <RangeField
          label="Сумма займа"
          value={values.loanAmount}
          displayValue={`$${values.loanAmount}`}
          min={LOAN_AMOUNT_RANGE.min}
          max={LOAN_AMOUNT_RANGE.max}
          step={LOAN_AMOUNT_RANGE.step}
          hint="От $200 до $1000 с шагом $100."
          onChange={onAmountChange}
        />

        <RangeField
          label="Срок займа"
          value={values.loanTerm}
          displayValue={`${values.loanTerm} дней`}
          min={LOAN_TERM_RANGE.min}
          max={LOAN_TERM_RANGE.max}
          step={LOAN_TERM_RANGE.step}
          hint="От 10 до 30 дней с шагом 1 день."
          onChange={onTermChange}
        />
      </div>

      {validationError ? <StatusBanner variant="error">{validationError}</StatusBanner> : null}
      {requestError ? <StatusBanner variant="error">{requestError}</StatusBanner> : null}
      {result ? (
        <StatusBanner variant="success">Заявка зарегистрирована, id: {result.id}</StatusBanner>
      ) : null}

      <FormActions>
        <Button type="button" variant="secondary" onClick={onBack}>
          Назад
        </Button>
        <Button type="button" onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? 'Отправка...' : 'Подать заявку'}
        </Button>
      </FormActions>
    </FormCard>
  )
}
