import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { logInWithEmail, logInWithGoogle } = useAuth()
  const navigate = useNavigate()

  async function handleEmailLogin(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await logInWithEmail(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleLogin() {
    setError('')
    setSubmitting(true)
    try {
      await logInWithGoogle()
      navigate('/')
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-green-950 px-6 pt-20">
      <div className="w-full max-w-sm bg-green-900/30 border border-yellow-500/30 rounded-xl p-8">
        <h1 className="text-3xl font-bold text-yellow-500 mb-6 text-center">Log In</h1>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center bg-red-500/10 border border-red-500/30 rounded p-2">
            {error}
          </p>
        )}

        <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
          <div className="text-right -mt-2">
            <Link to="/forgot-password" className="text-yellow-500/80 hover:text-yellow-500 text-sm">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="bg-yellow-500 text-green-950 font-bold py-2 rounded-full hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50"
          >
            {submitting ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-yellow-500/20"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-yellow-500/20"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={submitting}
          className="w-full bg-white text-green-950 font-bold py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 disabled:opacity-50"
        >
          Continue with Google
        </button>

        <p className="text-gray-400 text-sm text-center mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-yellow-500 hover:text-yellow-600 font-bold">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  )
}

export default Login