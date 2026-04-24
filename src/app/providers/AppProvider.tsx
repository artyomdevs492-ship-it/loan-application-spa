import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ApplicationStoreProvider } from '../../entities/application/model/store.tsx'

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <BrowserRouter>
      <ApplicationStoreProvider>{children}</ApplicationStoreProvider>
    </BrowserRouter>
  )
}
