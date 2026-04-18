import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../UserContext'
import styles from './Login.module.css'

export default function Login() {
  const navigate = useNavigate()
  const { loginWithCredentials } = useUser()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '', general: '' })
  }

  const validate = () => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password.trim()) errs.password = 'Password is required'
    return errs
  }

  const handleLogin = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const result = loginWithCredentials(form.email, form.password)
    if (result.success) {
      navigate('/account')
    } else {
      setErrors({ general: result.error })
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Signin to your<br />PopX account</h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>

        <div className={styles.form}>
          {errors.general && (
            <div className={styles.generalError}>{errors.general}</div>
          )}

          <div className={`${styles.fieldGroup} ${errors.email ? styles.fieldError : ''}`}>
            <label className={styles.label}>Email Address</label>
            <input
              className={styles.input}
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}

          <div className={`${styles.fieldGroup} ${errors.password ? styles.fieldError : ''}`}>
            <label className={styles.label}>Password</label>
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
            />
          </div>
          {errors.password && <p className={styles.errorMsg}>{errors.password}</p>}

          <button className={styles.btnLogin} onClick={handleLogin}>
            Login
          </button>

          <p className={styles.registerHint}>
            Don't have an account?{' '}
            <span className={styles.registerLink} onClick={() => navigate('/register')}>
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
