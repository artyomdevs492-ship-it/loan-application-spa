import { Navigate, Route, Routes } from 'react-router-dom'
import { ApplicationLayout } from '../../features/application-shell/ui/ApplicationLayout.tsx'
import { LoanConfirmationModal } from '../../features/loan-confirmation/ui/LoanConfirmationModal.tsx'
import { AddressWorkPage } from '../../pages/address-work/AddressWorkPage.tsx'
import { LoanParametersPage } from '../../pages/loan-parameters/LoanParametersPage.tsx'
import { PersonalInfoPage } from '../../pages/personal-info/PersonalInfoPage.tsx'
import { APP_ROUTES } from '../../shared/constants/routes.ts'

export function AppRouter() {
  return (
    <>
      <Routes>
        <Route element={<ApplicationLayout />}>
          <Route index element={<PersonalInfoPage />} />
          <Route path={APP_ROUTES.address} element={<AddressWorkPage />} />
          <Route path={APP_ROUTES.loan} element={<LoanParametersPage />} />
          <Route path="*" element={<Navigate to={APP_ROUTES.personal} replace />} />
        </Route>
      </Routes>
      <LoanConfirmationModal />
    </>
  )
}
