import { useNavigate } from 'react-router-dom'
import { useUser } from '../UserContext'
import styles from './AccountSettings.module.css'

function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function getAvatarColor(name) {
  const colors = ['#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95', '#8b5cf6']
  if (!name) return colors[0]
  return colors[name.charCodeAt(0) % colors.length]
}

export default function AccountSettings() {
  const { user } = useUser()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Account Settings</h2>
        </div>
        <div className={styles.noUser}>
          <p>No account found.</p>
          <button className={styles.backBtn} onClick={() => navigate('/')}>Go to Home</button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Account Settings</h2>
      </div>

      <div className={styles.profileCard}>
        <div className={styles.avatarWrapper}>
          <div className={styles.avatar} style={{ background: getAvatarColor(user.fullName) }}>
            <span className={styles.initials}>{getInitials(user.fullName)}</span>
          </div>
          <button className={styles.cameraBtn} aria-label="Change photo">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </button>
        </div>

        <div className={styles.profileInfo}>
          <h3 className={styles.name}>{user.fullName}</h3>
          <p className={styles.email}>{user.email}</p>
        </div>
      </div>

      <div className={styles.bio}>
        <p>
          {user.company
            ? `Works at ${user.company}. `
            : ''}
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div className={styles.divider} />

      <button className={styles.logoutBtn} onClick={() => navigate('/')}>
        Logout
      </button>
    </div>
  )
}
