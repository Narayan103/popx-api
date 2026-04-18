import { createContext, useContext, useState } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  // accounts is a list of all registered users: { fullName, email, password, phone, company, isAgency }
  const [accounts, setAccounts] = useState([])

  const registerAccount = (data) => {
    setAccounts(prev => [...prev, data])
    setUser(data)
  }

  const loginWithCredentials = (email, password) => {
    const found = accounts.find(
      a => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    )
    if (found) {
      setUser(found)
      return { success: true }
    }
    if (accounts.length === 0) {
      return { success: false, error: 'No account found. Please create an account first.' }
    }
    const emailExists = accounts.find(a => a.email.toLowerCase() === email.toLowerCase())
    if (!emailExists) {
      return { success: false, error: 'No account found with this email. Please register first.' }
    }
    return { success: false, error: 'Incorrect password. Please try again.' }
  }

  const logout = () => setUser(null)

  return (
    <UserContext.Provider value={{ user, accounts, registerAccount, loginWithCredentials, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  return useContext(UserContext)
}
