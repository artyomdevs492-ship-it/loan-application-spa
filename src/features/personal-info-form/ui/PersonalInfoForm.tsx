import { GENDER_OPTIONS, PHONE_MASK_PLACEHOLDER } from '../../../entities/application/model/constants.ts'
import { Button } from '../../../shared/ui/Button.tsx'
import { FormActions } from '../../../shared/ui/FormActions.tsx'
import { FormCard } from '../../../shared/ui/FormCard.tsx'
import { FormHeader } from '../../../shared/ui/FormHeader.tsx'
import { SelectField } from '../../../shared/ui/SelectField.tsx'
import { TextField } from '../../../shared/ui/TextField.tsx'
import type { ApplicationFormValues, Gender, PersonalStepErrors } from '../../../types/forms.ts'

type PersonalInfoFormProps = {
  errors: PersonalStepErrors
  onFirstNameChange: (value: string) => void
  onGenderChange: (value: Gender) => void
  onLastNameChange: (value: string) => void
  onNext: () => void
  onPhoneChange: (value: string) => void
  values: ApplicationFormValues
}

export function PersonalInfoForm({
  errors,
  onFirstNameChange,
  onGenderChange,
  onLastNameChange,
  onNext,
  onPhoneChange,
  values,
}: PersonalInfoFormProps) {
  return (
    <FormCard>
      <FormHeader
        stepLabel="Шаг 1 из 3"
        title="Личные данные"
        description="Введите контактную информацию и базовые персональные данные заявителя."
      />

      <div className="field-grid">
        <TextField
          label="Телефон"
          type="tel"
          value={values.phone}
          placeholder={PHONE_MASK_PLACEHOLDER}
          onChange={(event) => onPhoneChange(event.target.value)}
          error={errors.phone}
        />

        <TextField
          label="Имя"
          value={values.firstName}
          onChange={(event) => onFirstNameChange(event.target.value)}
          error={errors.firstName}
        />

        <TextField
          label="Фамилия"
          value={values.lastName}
          onChange={(event) => onLastNameChange(event.target.value)}
          error={errors.lastName}
        />

        <SelectField
          label="Пол"
          value={values.gender}
          placeholder="Выберите пол"
          onChange={(value) => onGenderChange(value as Gender)}
          options={[...GENDER_OPTIONS]}
          error={errors.gender}
        />
      </div>

      <FormActions align="end">
        <Button type="button" onClick={onNext}>
          Далее
        </Button>
      </FormActions>
    </FormCard>
  )
}
