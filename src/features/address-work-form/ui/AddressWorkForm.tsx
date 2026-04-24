import { Button } from '../../../shared/ui/Button.tsx'
import { FormActions } from '../../../shared/ui/FormActions.tsx'
import { FormCard } from '../../../shared/ui/FormCard.tsx'
import { FormHeader } from '../../../shared/ui/FormHeader.tsx'
import { SelectField } from '../../../shared/ui/SelectField.tsx'
import { TextField } from '../../../shared/ui/TextField.tsx'
import type { AddressStepErrors, ApplicationFormValues } from '../../../types/forms.ts'

type AddressWorkFormProps = {
  errors: AddressStepErrors
  isLoadingWorkplaces: boolean
  onAddressChange: (value: string) => void
  onBack: () => void
  onNext: () => void
  onReloadWorkplaces: () => void
  onWorkplaceChange: (value: string) => void
  values: ApplicationFormValues
  workplaceLoadError: string | null
  workplaces: string[]
}

export function AddressWorkForm({
  errors,
  isLoadingWorkplaces,
  onAddressChange,
  onBack,
  onNext,
  onReloadWorkplaces,
  onWorkplaceChange,
  values,
  workplaceLoadError,
  workplaces,
}: AddressWorkFormProps) {
  return (
    <FormCard>
      <FormHeader
        stepLabel="Шаг 2 из 3"
        title="Адрес и место работы"
        description="Выберите категорию из API dummyjson и укажите адрес проживания."
      />

      <div className="field-grid">
        <SelectField
          label="Место работы"
          value={values.workplace}
          placeholder="Выберите категорию"
          onChange={onWorkplaceChange}
          options={workplaces.map((workplace) => ({
            label: workplace,
            value: workplace,
          }))}
          error={errors.workplace}
          hint={isLoadingWorkplaces ? 'Загрузка списка категорий...' : undefined}
        />

        <TextField
          className="field-full"
          label="Адрес проживания"
          value={values.address}
          placeholder="Например, Москва, ул. Ленина, 10"
          onChange={(event) => onAddressChange(event.target.value)}
          error={errors.address}
        />
      </div>

      {workplaceLoadError ? (
        <div className="inline-toolbar">
          <p className="inline-error">{workplaceLoadError}</p>
          <Button type="button" variant="ghost" onClick={onReloadWorkplaces}>
            Повторить загрузку
          </Button>
        </div>
      ) : null}

      <FormActions>
        <Button type="button" variant="secondary" onClick={onBack}>
          Назад
        </Button>
        <Button type="button" onClick={onNext}>
          Далее
        </Button>
      </FormActions>
    </FormCard>
  )
}
