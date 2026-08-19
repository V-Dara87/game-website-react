import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { resetPassword } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await resetPassword(email)
      setSent(true)
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-green-950 px-6 pt-20">
      <div className="w-full max-w-sm bg-green-900/30 border border-yellow-500/30 rounded-xl p-8">
        <h1 className="text-3xl font-bold text-yellow-500 mb-2 text-center">Reset Password</h1>
        <p className="text-gray-400 text-sm text-center mb-6">
          Enter your email and we'll send you a link to reset your password.
        </p>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center bg-red-500/10 border border-red-500/30 rounded p-2">
            {error}
          </p>
        )}

        {sent ? (
          <p className="text-green-400 text-sm text-center bg-green-500/10 border border-green-500/30 rounded p-3">
            Check your inbox for a password reset link.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-green-950 border border-yellow-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-yellow-500 text-green-950 font-bold py-2 rounded-full hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50"
            >
              {submitting ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="text-gray-400 text-sm text-center mt-6">
          Remembered your password?{' '}
          <Link to="/login" className="text-yellow-500 hover:text-yellow-600 font-bold">
            Log in
          </Link>
        </p>
      </div>
    </section>
  )
}

export default ForgotPassword