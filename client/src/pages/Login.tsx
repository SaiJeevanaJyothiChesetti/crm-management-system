import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      notify('Login successful')
      navigate('/')
    } catch {
      notify('Invalid email or password', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <div className="auth-copy">
          <span className="eyebrow">BDA CRM</span>
          <h1>Manufacturing pipeline control center</h1>
          <p>
            Track leads, follow-ups, revenue, team tasks, and pipeline movement
            from one clean workspace.
          </p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Login</h2>
          <label>
            Email
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
          <p>
            New to the workspace? <Link to="/register">Create account</Link>
          </p>
        </form>
      </div>
    </section>
  )
}
