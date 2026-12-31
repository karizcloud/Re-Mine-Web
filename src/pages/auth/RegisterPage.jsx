import { useState } from 'react'
import { Link, NavLink, useNavigate, Navigate } from 'react-router-dom'
import { Lock, Mail, Shield, Sparkles, User } from 'lucide-react'
import { Brand } from '../../components/common/Brand.jsx'
import { PrimaryButton } from '../../components/common/PrimaryButton.jsx'
import { AuthInput } from '../../components/auth/AuthInput.jsx'
import { BotanicalDecoration } from '../../components/landing/BotanicalDecoration.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import '../../styles/auth.css'

export function RegisterPage() {
  const navigate = useNavigate()
  const { isAuthenticated, register } = useAuth()

  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)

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
    if (!values.name.trim()) nextErrors.name = 'Enter your full name.'
    if (!values.email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!values.password) nextErrors.password = 'Enter your password.'
    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.'
    } else if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    try {
      await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      })
      navigate('/signin', { state: { accountCreated: true } })
    } catch (err) {
      setFormError(err.message || 'Unable to save your account. Please try again.')
    }
  }

  return (
    <div className="auth-page page-enter">
      <BotanicalDecoration variant="auth" />
      <BotanicalDecoration variant="auth-top-right" />
      <header className="auth-header">
        <Brand />
        <p className="top-header-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </header>
      <main className="auth-main">
        <aside className="auth-brand-panel">
          <div className="brand-panel-inner">
            <h1 className="auth-editorial-title">Create your{'\n'}account</h1>
            <p className="auth-editorial-subtitle">
              Join Re-Mine AI and start discovering hidden value in e-waste.
            </p>
            <span className="auth-accent-line" aria-hidden="true" />
            <div className="auth-feature-list">
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <User size={18} />
                </span>
                <div>
                  <strong>Quick & easy</strong>
                  <p>Create your profile in less than a minute.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <Sparkles size={18} />
                </span>
                <div>
                  <strong>AI-first platform</strong>
                  <p>Intelligent insights for smarter decisions.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon-badge">
                  <Shield size={18} />
                </span>
                <div>
                  <strong>Trusted & secure</strong>
                  <p>Your data is safe with us.</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
        <section className="auth-form-wrap">
          <div className="auth-card-container">
            <div className="auth-card-head">
              <h2>Sign up</h2>
              <p>Create an account to get started</p>
            </div>
            <form noValidate onSubmit={submit}>
              <AuthInput
                id="name"
                label="Full name"
                Icon={User}
                autoComplete="name"
                value={values.name}
                onChange={updateField}
                placeholder="Enter your full name"
                error={errors.name}
              />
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
                autoComplete="new-password"
                value={values.password}
                onChange={updateField}
                placeholder="Create a password"
                error={errors.password}
              />
              <AuthInput
                id="confirmPassword"
                label="Confirm password"
                type="password"
                Icon={Lock}
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={updateField}
                placeholder="Confirm your password"
                error={errors.confirmPassword}
              />

              <div className="auth-options-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />
                  <span>
                    I agree to the{' '}
                    <a href="/#terms" onClick={(e) => e.preventDefault()}>
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="/#privacy" onClick={(e) => e.preventDefault()}>
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </div>

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <PrimaryButton className="auth-submit">Create account</PrimaryButton>
            </form>
            <p className="auth-card-footer">
              Already have an account? <NavLink to="/signin">Sign in</NavLink>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
