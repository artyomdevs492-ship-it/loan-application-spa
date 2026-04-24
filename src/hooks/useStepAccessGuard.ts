import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { canAccessStep } from '../entities/application/model/selectors.ts'
import { useApplicationStore } from './useApplicationStore.ts'
import type { FormStep } from '../types/forms.ts'

export function useStepAccessGuard(step: FormStep, fallbackRoute: string) {
  const navigate = useNavigate()
  const {
    state: { form },
  } = useApplicationStore()
  const isAllowed = canAccessStep(step, form)

  useEffect(() => {
    if (!isAllowed) {
      navigate(fallbackRoute, { replace: true })
    }
  }, [fallbackRoute, isAllowed, navigate])

  return isAllowed
}
