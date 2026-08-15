import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { currentUser, isAdmin } = useAuth()

  if (!currentUser) {
    return <Navigate to="/login" replace />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-950 text-center px-6 pt-20">
        <div>
          <h1 className="text-3xl font-bold text-yellow-500 mb-4">Admins only</h1>
          <p className="text-gray-300">You're signed in, but this area is restricted to admins.</p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute