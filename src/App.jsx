import { AuthProvider } from './context/AuthContext.jsx'
import { AppRoutes } from './app/routes.jsx'
import { CustomMagneticCursor } from './components/common/CustomMagneticCursor.jsx'

import './styles/global.css'
import './styles/App.css'
import './styles/landing.css'
import './styles/auth.css'
import './styles/method-selection.css'
import './styles/upload.css'
import './styles/device-details.css'
import './styles/review.css'
import './styles/workspace.css'

export default function App() {
  return (
    <AuthProvider>
      <CustomMagneticCursor />
      <AppRoutes />
    </AuthProvider>
  )
}
