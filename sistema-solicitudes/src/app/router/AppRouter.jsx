import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout1'
import { APP_ROUTES } from '../../constants/routes'
import EmitterPage from '../../pages/emitter/EmitterPage'
import ApproverPage from '../../pages/approver/ApproverPage'
import NotFoundPage from '../../pages/shared/NotFoundPage'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path={APP_ROUTES.HOME}
            element={<Navigate to={APP_ROUTES.EMITTER} replace />}
          />
          <Route path={APP_ROUTES.EMITTER} element={<EmitterPage />} />
          <Route path={APP_ROUTES.APPROVER} element={<ApproverPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter