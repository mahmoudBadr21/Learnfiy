import { useContext } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import FullPageSpinner from "../../utility/FullPageSpinner"

function ProtectedRoute({ roles }) {
  const { user, loading } = useContext(AuthContext)

  if (loading) return <FullPageSpinner />

  if (!user) return <Navigate to="/login" replace />

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/profile" replace />
  }

  return <Outlet />
}

export default ProtectedRoute