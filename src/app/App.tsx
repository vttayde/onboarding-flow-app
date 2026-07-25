import { Navigate, Route, Routes } from 'react-router-dom'
import { CompletePage } from '../pages/CompletePage'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { PaymentPage } from '../pages/PaymentPage'
import { ProfilePage } from '../pages/ProfilePage'
import { SongsPage } from '../pages/SongsPage'

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/onboarding/1" element={<ProfilePage />} />
      <Route path="/onboarding/2" element={<SongsPage />} />
      <Route path="/onboarding/3" element={<PaymentPage />} />
      <Route path="/onboarding/4" element={<CompletePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
