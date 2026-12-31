import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { BarChart3, Leaf, Lock, Mail, Shield } from 'lucide-react'
import { Brand } from '../../components/common/Brand.jsx'
import { PrimaryButton } from '../../components/common/PrimaryButton.jsx'
import { AuthInput } from '../../components/auth/AuthInput.jsx'
import { BotanicalDecoration } from '../../components/landing/BotanicalDecoration.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import '../../styles/auth.css'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, login } = useAuth()

  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setFormError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!values.password) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    try {
      await login({ email: values.email, password: values.password })
      navigate('/method-selection')
    } catch (err) {
      setFormError(err.message || 'Unable to sign in. Please try again.')
    }
  }

  return (
    <div className="auth-page page-enter">
      <BotanicalDecoration variant="auth" />
      <BotanicalDecoration variant="auth-top-right" />
      <header className="auth-header">
        <Brand />
      </header>
      <main className="auth-main">
        <aside className="auth-brand-panel">
          <div className="brand-panel-inner">
            <h1 className="auth-editorial-title">Welcome{'\n'}back</h1>
            <p className="auth-editorial-subtitle">Sign in to continue your e-waste journey.</p>
            <span className="auth-accent-line" aria-hidden="true" />
            <div className="auth-feature-list">
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <Shield size={18} />
                </span>
                <div>
                  <strong>Secure & private</strong>
                  <p>Your data is protected at every step.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <BarChart3 size={18} />
                </span>
                <div>
                  <strong>AI-powered accuracy</strong>
                  <p>Advanced analysis you can trust.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <Leaf size={18} />
                </span>
                <div>
                  <strong>Sustainable impact</strong>
                  <p>Turning e-waste into real value.</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
        <section className="auth-form-wrap">
          <div className="auth-card-container">
            <div className="auth-card-head">
              <h2>Sign in</h2>
              <p>Enter your credentials to access your account</p>
            </div>

            {location.state?.accountCreated && (
              <p className="auth-notice" role="status">
                Account created. Please sign in to continue.
              </p>
            )}
            {location.state?.passwordReset && (
              <p className="auth-notice" role="status">
                Password updated. Sign in with your new password.
              </p>
            )}

            <form noValidate onSubmit={submit}>
              <AuthInput
                id="email"
                label="Email address"
                type="email"
                Icon={Mail}
                autoComplete="email"
                value={values.email}
                onChange={updateField}
                placeholder="Enter your email"
                error={errors.email}
              />
              <AuthInput
                id="password"
                label="Password"
                type="password"
                Icon={Lock}
                autoComplete="current-password"
                value={values.password}
                onChange={updateField}
                placeholder="Enter your password"
                error={errors.password}
              />

              <div className="auth-options-row">
                <label className="checkbox-label">
                  <input type="checkbox" name="remember" />
                  <span>Remember me</span>
                </label>
                <Link className="forgot-link" to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <PrimaryButton className="auth-submit">Sign in</PrimaryButton>
            </form>
            <p className="auth-card-footer">
              Don't have an account? <NavLink to="/signup">Sign up</NavLink>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
