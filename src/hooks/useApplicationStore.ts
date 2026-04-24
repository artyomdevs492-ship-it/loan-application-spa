import { useContext } from 'react'
import {
  ApplicationActionsContext,
  ApplicationStateContext,
} from '../entities/application/model/store.tsx'

export function useApplicationStore() {
  const state = useContext(ApplicationStateContext)
  const actions = useContext(ApplicationActionsContext)

  if (!state || !actions) {
    throw new Error('useApplicationStore must be used within ApplicationStoreProvider')
  }

  return { state, actions }
}
