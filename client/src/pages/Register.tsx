import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'BDA',
  })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    try {
      await register(form)
      notify('Account created')
      navigate('/')
    } catch {
      notify('Could not create account', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <div className="auth-copy">
          <span className="eyebrow">Team setup</span>
          <h1>Create your CRM workspace access</h1>
          <p>Use this account to manage leads, tasks, pipeline stages, and follow-up activity.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Register</h2>
          <label>
            Name
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </label>
          <label>
            Email
            <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} type="email" required />
          </label>
          <label>
            Password
            <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} type="password" minLength={6} required />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option>BDA</option>
              <option>Sales</option>
              <option>Manager</option>
              <option>Admin</option>
            </select>
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create account'}
          </button>
          <p>
            Already registered? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </section>
  )
}
