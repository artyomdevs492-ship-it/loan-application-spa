import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type PropsWithChildren,
} from 'react'
import { createProduct, getWorkplaceCategories } from '../../../services/api.ts'
import { isAbortError, resolveErrorMessage } from '../../../shared/lib/errors.ts'
import type { ApplicationFieldName, ApplicationFormValues } from '../../../types/forms.ts'
import type { ApplicationState } from '../../../types/state.ts'
import { getApplicantName } from './selectors.ts'
import { applicationReducer, initialApplicationState } from './reducer.ts'

type ApplicationStoreActions = {
  closeConfirmation: () => void
  loadWorkplaces: () => Promise<void>
  submitApplication: () => Promise<void>
  updateField: <Key extends ApplicationFieldName>(
    field: Key,
    value: ApplicationFormValues[Key],
  ) => void
}

const ApplicationStateContext = createContext<ApplicationState | null>(null)
const ApplicationActionsContext = createContext<ApplicationStoreActions | null>(null)

export function ApplicationStoreProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(applicationReducer, initialApplicationState)
  const workplacesAbortRef = useRef<AbortController | null>(null)
  const submitAbortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => {
      workplacesAbortRef.current?.abort()
      submitAbortRef.current?.abort()
    }
  }, [])

  const updateField = useCallback<ApplicationStoreActions['updateField']>((field, value) => {
    dispatch({
      type: 'form/updateField',
      field,
      value,
    })
  }, [])

  const loadWorkplaces = useCallback(async () => {
    if (state.workplaces.status === 'loading' || state.workplaces.data.length > 0) {
      return
    }

    workplacesAbortRef.current?.abort()
    const controller = new AbortController()
    workplacesAbortRef.current = controller

    dispatch({ type: 'workplaces/request' })

    try {
      const workplaces = await getWorkplaceCategories({ signal: controller.signal })
      dispatch({ type: 'workplaces/success', payload: workplaces })
    } catch (error) {
      if (isAbortError(error)) {
        return
      }

      dispatch({
        type: 'workplaces/failure',
        payload: resolveErrorMessage(error, 'Не удалось загрузить список мест работы.'),
      })
    }
  }, [state.workplaces.data.length, state.workplaces.status])

  const submitApplication = useCallback(async () => {
    if (state.submission.status === 'submitting') {
      return
    }

    submitAbortRef.current?.abort()
    const controller = new AbortController()
    submitAbortRef.current = controller

    dispatch({ type: 'submission/request' })

    try {
      const result = await createProduct(getApplicantName(state.form), {
        signal: controller.signal,
      })

      dispatch({ type: 'submission/success', payload: result })
      dispatch({
        type: 'confirmation/open',
        payload: {
          firstName: state.form.firstName,
          lastName: state.form.lastName,
          loanAmount: state.form.loanAmount,
          loanTerm: state.form.loanTerm,
        },
      })
    } catch (error) {
      if (isAbortError(error)) {
        return
      }

      dispatch({
        type: 'submission/failure',
        payload: resolveErrorMessage(error, 'Не удалось отправить заявку.'),
      })
    }
  }, [state.form, state.submission.status])

  const closeConfirmation = useCallback(() => {
    dispatch({ type: 'confirmation/close' })
  }, [])

  const actions = useMemo<ApplicationStoreActions>(
    () => ({
      closeConfirmation,
      loadWorkplaces,
      submitApplication,
      updateField,
    }),
    [closeConfirmation, loadWorkplaces, submitApplication, updateField],
  )

  return (
    <ApplicationStateContext.Provider value={state}>
      <ApplicationActionsContext.Provider value={actions}>
        {children}
      </ApplicationActionsContext.Provider>
    </ApplicationStateContext.Provider>
  )
}

export { ApplicationActionsContext, ApplicationStateContext }
