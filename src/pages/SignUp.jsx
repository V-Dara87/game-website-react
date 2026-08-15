import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignUp() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { signUpWithEmail, logInWithGoogle } = useAuth()
  const navigate = useNavigate()

  async function handleEmailSignUp(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await signUpWithEmail(email, password, displayName)
      navigate('/')
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleSignUp() {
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
        <h1 className="text-3xl font-bold text-yellow-500 mb-2 text-center">Sign Up</h1>
        <p className="text-gray-400 text-sm text-center mb-6">
          Get emailed the moment a new announcement drops.
        </p>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center bg-red-500/10 border border-red-500/30 rounded p-2">
            {error}
          </p>
        )}

        <form onSubmit={handleEmailSignUp} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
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
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-yellow-500 text-green-950 font-bold py-2 rounded-full hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50"
          >
            {submitting ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-yellow-500/20"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-yellow-500/20"></div>
        </div>

        <button
          onClick={handleGoogleSignUp}
          disabled={submitting}
          className="w-full bg-white text-green-950 font-bold py-2 rounded-full hover:bg-gray-100 transition-colors duration-200 disabled:opacity-50"
        >
          Continue with Google
        </button>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-yellow-500 hover:text-yellow-600 font-bold">
            Log in
          </Link>
        </p>
      </div>
    </section>
  )
}

export default SignUp