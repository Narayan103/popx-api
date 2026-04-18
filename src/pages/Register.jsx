import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../UserContext'
import styles from './Register.module.css'

export default function Register() {
  const navigate = useNavigate()
  const { registerAccount, accounts } = useUser()
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '', password: '', company: '', isAgency: 'yes',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    else if (accounts.find(a => a.email.toLowerCase() === form.email.toLowerCase())) {
      errs.email = 'An account with this email already exists'
    }
    if (!form.password.trim()) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Min 6 characters'
    return errs
  }

  const handleSubmit = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    registerAccount({ ...form })
    navigate('/account')
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Create your<br />PopX account</h1>

        <div className={styles.form}>
          <div className={`${styles.fieldGroup} ${errors.fullName ? styles.fieldError : ''}`}>
            <label className={styles.label}>Full Name<span className={styles.required}>*</span></label>
            <input className={styles.input} type="text" name="fullName" placeholder="e.g. John Smith" value={form.fullName} onChange={handleChange} />
          </div>
          {errors.fullName && <p className={styles.errorMsg}>{errors.fullName}</p>}

          <div className={`${styles.fieldGroup} ${errors.phone ? styles.fieldError : ''}`}>
            <label className={styles.label}>Phone number<span className={styles.required}>*</span></label>
            <input className={styles.input} type="tel" name="phone" placeholder="e.g. +91 98765 43210" value={form.phone} onChange={handleChange} />
          </div>
          {errors.phone && <p className={styles.errorMsg}>{errors.phone}</p>}

          <div className={`${styles.fieldGroup} ${errors.email ? styles.fieldError : ''}`}>
            <label className={styles.label}>Email address<span className={styles.required}>*</span></label>
            <input className={styles.input} type="email" name="email" placeholder="e.g. john@example.com" value={form.email} onChange={handleChange} />
          </div>
          {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}

          <div className={`${styles.fieldGroup} ${errors.password ? styles.fieldError : ''}`}>
            <label className={styles.label}>Password <span className={styles.required}>*</span></label>
            <input className={styles.input} type="password" name="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
          </div>
          {errors.password && <p className={styles.errorMsg}>{errors.password}</p>}

          <div className={styles.fieldGroup}>
            <label className={styles.label}>Company name</label>
            <input className={styles.input} type="text" name="company" placeholder="e.g. Acme Inc. (optional)" value={form.company} onChange={handleChange} />
          </div>

          <div className={styles.radioGroup}>
            <p className={styles.radioLabel}>Are you an Agency?<span className={styles.required}>*</span></p>
            <div className={styles.radioOptions}>
              <label className={styles.radioOption}>
                <input type="radio" name="isAgency" value="yes" checked={form.isAgency === 'yes'} onChange={handleChange} className={styles.radioInput} />
                <span className={styles.radioCustom} />
                Yes
              </label>
              <label className={styles.radioOption}>
                <input type="radio" name="isAgency" value="no" checked={form.isAgency === 'no'} onChange={handleChange} className={styles.radioInput} />
                <span className={styles.radioCustom} />
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <button className={styles.btnCreate} onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </div>
  )
}
