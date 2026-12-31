import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

import { LandingPage } from '../pages/landing/LandingPage.jsx'
import { LoginPage } from '../pages/auth/LoginPage.jsx'
import { RegisterPage } from '../pages/auth/RegisterPage.jsx'
import { PasswordResetPage } from '../pages/auth/PasswordResetPage.jsx'
import { DashboardPage } from '../pages/dashboard/DashboardPage.jsx'
import { MethodSelectionPage } from '../pages/device/MethodSelectionPage.jsx'
import { DeviceSubmissionPage } from '../pages/device/DeviceSubmissionPage.jsx'
import { DeviceDetailsPage } from '../pages/device/DeviceDetailsPage.jsx'
import { DeviceReviewPage } from '../pages/device/DeviceReviewPage.jsx'
import { AnalysisPage } from '../pages/analysis/AnalysisPage.jsx'
import { MaterialProfilePage } from '../pages/materials/MaterialProfilePage.jsx'
import { MaterialResearchPage } from '../pages/materials/MaterialResearchPage.jsx'
import { RecoveryProfilePage } from '../pages/recovery/RecoveryProfilePage.jsx'
import { MaterialEvidencePage } from '../pages/recovery/MaterialEvidencePage.jsx'
import { ValueEstimationPage } from '../pages/valuation/ValueEstimationPage.jsx'
import { FinalAssessmentPage } from '../pages/assessment/FinalAssessmentPage.jsx'

function GuestRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return null
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return null
  return isAuthenticated ? children : <Navigate to="/signin" replace />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/signin"
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <GuestRoute>
            <PasswordResetPage />
          </GuestRoute>
        }
      />

      <Route
        path="/method-selection"
        element={
          <ProtectedRoute>
            <MethodSelectionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <DeviceSubmissionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/device-details"
        element={
          <ProtectedRoute>
            <DeviceDetailsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/review"
        element={
          <ProtectedRoute>
            <DeviceReviewPage />
          </ProtectedRoute>
        }
      />

      <Route path="/analysis" element={<AnalysisPage />} />
      <Route path="/material-profile" element={<MaterialProfilePage />} />
      <Route path="/material-research" element={<MaterialResearchPage />} />
      <Route path="/recovery-profile" element={<RecoveryProfilePage />} />
      <Route path="/material-evidence" element={<MaterialEvidencePage />} />
      <Route path="/value-estimation" element={<ValueEstimationPage />} />
      <Route path="/final-assessment" element={<FinalAssessmentPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />

      {/* Fallback redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
