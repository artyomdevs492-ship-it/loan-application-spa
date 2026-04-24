import { defaultApplicationForm } from './constants.ts'
import type { DummyJsonCreateProductResponse } from '../../../types/api.ts'
import type { ApplicationFieldName, ApplicationFormValues } from '../../../types/forms.ts'
import type { ApplicationState, ConfirmationPayload } from '../../../types/state.ts'

type UpdateFieldAction = {
  type: 'form/updateField'
  field: ApplicationFieldName
  value: ApplicationFormValues[ApplicationFieldName]
}

type ApplicationAction =
  | UpdateFieldAction
  | { type: 'workplaces/request' }
  | { type: 'workplaces/success'; payload: string[] }
  | { type: 'workplaces/failure'; payload: string }
  | { type: 'submission/request' }
  | { type: 'submission/success'; payload: DummyJsonCreateProductResponse }
  | { type: 'submission/failure'; payload: string }
  | { type: 'confirmation/open'; payload: ConfirmationPayload }
  | { type: 'confirmation/close' }

export const initialApplicationState: ApplicationState = {
  form: defaultApplicationForm,
  workplaces: {
    data: [],
    status: 'idle',
    error: null,
  },
  submission: {
    status: 'idle',
    error: null,
    result: null,
  },
  confirmation: null,
}

export function applicationReducer(
  state: ApplicationState,
  action: ApplicationAction,
): ApplicationState {
  switch (action.type) {
    case 'form/updateField':
      return {
        ...state,
        form: {
          ...state.form,
          [action.field]: action.value,
        },
      }

    case 'workplaces/request':
      return {
        ...state,
        workplaces: {
          ...state.workplaces,
          status: 'loading',
          error: null,
        },
      }

    case 'workplaces/success':
      return {
        ...state,
        workplaces: {
          data: action.payload,
          status: 'success',
          error: null,
        },
      }

    case 'workplaces/failure':
      return {
        ...state,
        workplaces: {
          ...state.workplaces,
          status: 'error',
          error: action.payload,
        },
      }

    case 'submission/request':
      return {
        ...state,
        submission: {
          ...state.submission,
          status: 'submitting',
          error: null,
        },
      }

    case 'submission/success':
      return {
        ...state,
        submission: {
          status: 'success',
          error: null,
          result: action.payload,
        },
      }

    case 'submission/failure':
      return {
        ...state,
        submission: {
          ...state.submission,
          status: 'error',
          error: action.payload,
        },
      }

    case 'confirmation/open':
      return {
        ...state,
        confirmation: action.payload,
      }

    case 'confirmation/close':
      return {
        ...state,
        confirmation: null,
      }

    default:
      return state
  }
}

export type { ApplicationAction }
