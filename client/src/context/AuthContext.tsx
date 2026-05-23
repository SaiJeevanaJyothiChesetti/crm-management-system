import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react'
import api from '../services/api'
import type { User } from '../types'

type AuthContextValue = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (payload: {
    name: string
    email: string
    password: string
    role: string
  }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('crm_user')
    return storedUser ? JSON.parse(storedUser) : null
  })

  const saveUser = (nextUser: User) => {
    localStorage.setItem('crm_user', JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login: async (email, password) => {
        const { data } = await api.post<User>('/auth/login', { email, password })
        saveUser(data)
      },
      register: async (payload) => {
        const { data } = await api.post<User>('/auth/register', payload)
        saveUser(data)
      },
      logout: () => {
        localStorage.removeItem('crm_user')
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
