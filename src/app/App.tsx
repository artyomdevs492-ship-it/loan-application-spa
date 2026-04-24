import { AppProvider } from './providers/AppProvider.tsx'
import { AppRouter } from './router/AppRouter.tsx'

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
