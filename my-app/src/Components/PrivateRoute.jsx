import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

export default function PrivateRoute({ children, requiredRole }) {
  const { user } = useContext(AuthContext)

  if (!user) return <Navigate to="/login" replace />

  // Verifica el rol dentro del claim de Microsoft
  const roleKey = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
  if (requiredRole && user[roleKey] !== requiredRole)
    return <Navigate to="/login" replace />

  return children
}