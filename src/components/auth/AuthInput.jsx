import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export function AuthInput({
  id,
  label,
  type = 'text',
  autoComplete,
  value,
  onChange,
  error,
  placeholder,
  Icon,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const currentType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className={`auth-input-group ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrapper">
        {Icon && <Icon className="auth-field-icon" size={17} strokeWidth={1.7} aria-hidden="true" />}

        <input
          id={id}
          name={id}
          type={currentType}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={Icon ? 'has-left-icon' : ''}
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff size={16} strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Eye size={16} strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}
