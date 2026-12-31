import { useState } from 'react'
import { NavLink, useNavigate, Navigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import { Brand } from '../../components/common/Brand.jsx'
import { PrimaryButton } from '../../components/common/PrimaryButton.jsx'
import { AuthInput } from '../../components/auth/AuthInput.jsx'
import { BotanicalDecoration } from '../../components/landing/BotanicalDecoration.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import '../../styles/auth.css'

export function PasswordResetPage() {
  const navigate = useNavigate()
  const { isAuthenticated, resetPassword } = useAuth()

  const [values, setValues] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })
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
      nextErrors.password = 'Enter a new password.'
    } else if (values.password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.'
    }
    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your new password.'
    } else if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const result = await resetPassword(values.email, values.password)
    if (!result.ok) {
      setFormError(
        result.reason === 'account-not-found'
          ? 'No account exists for that email. Create an account or use the email you registered with.'
          : 'Unable to update your password. Please try again.'
      )
      return
    }

    navigate('/signin', { replace: true, state: { passwordReset: true } })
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
            <h1 className="auth-editorial-title">Account{'\n'}recovery</h1>
            <p className="auth-editorial-subtitle">
              Set a new password to return to your material intelligence workspace.
            </p>
            <span className="auth-accent-line" aria-hidden="true" />
          </div>
        </aside>
        <section className="auth-form-wrap">
          <div className="auth-card-container">
            <div className="auth-card-head">
              <h2>Reset password</h2>
              <p>Choose a new password for your account.</p>
            </div>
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
                label="New password"
                type="password"
                Icon={Lock}
                autoComplete="new-password"
                value={values.password}
                onChange={updateField}
                placeholder="Enter new password"
                error={errors.password}
              />
              <AuthInput
                id="confirmPassword"
                label="Confirm new password"
                type="password"
                Icon={Lock}
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={updateField}
                placeholder="Confirm new password"
                error={errors.confirmPassword}
              />

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <PrimaryButton className="auth-submit">Update password</PrimaryButton>
            </form>
            <p className="auth-card-footer">
              Remembered your password? <NavLink to="/signin">Sign in</NavLink>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
