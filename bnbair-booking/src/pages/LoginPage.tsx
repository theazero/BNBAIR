import { FormEvent, useState } from 'react'
import { authAPI, auth } from '../services/api'
import Header from '../components/Header'

type LoginPageProps = {
  onLogin: () => void
  onSwitchToRegister: () => void
  onBack: () => void
}

export default function LoginPage({
  onLogin,
  onSwitchToRegister,
  onBack,
}: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await authAPI.login({ email, password })
      auth.setToken(response.token)
      auth.setUser(response.user)
      onLogin()
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.')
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
          <h2 className="text-2xl font-bold text-dark-gray text-center">Log in</h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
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
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <p className="text-xs text-center text-medium-gray">
            No account yet?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-primary-blue font-medium hover:underline"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
