import { FormEvent, useState } from 'react'
import { authAPI, auth } from '../services/api'
import Header from '../components/Header'

type RegisterPageProps = {
  onRegister: () => void
  onSwitchToLogin: () => void
  onBack: () => void
}

export default function RegisterPage({
  onRegister,
  onSwitchToLogin,
  onBack,
}: RegisterPageProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password.length < 4) {
      setError('Password must be at least 4 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await authAPI.register({ name, email, password })
      auth.setToken(response.token)
      auth.setUser(response.user)
      onRegister()
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header showBackButton onBack={onBack} />

      {/* Content */}
      <div className="gradient-hero min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-md max-w-sm w-full p-6 space-y-5">
          <h2 className="text-2xl font-bold text-dark-gray text-center">Create account</h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs text-medium-gray mb-1">Name</label>
              <input
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs text-medium-gray mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs text-medium-gray mb-1">Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-xs text-red-600 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-blue text-white py-1.5 rounded-md text-sm font-medium hover:bg-opacity-90 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="text-xs text-center text-medium-gray">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-primary-blue font-medium hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
