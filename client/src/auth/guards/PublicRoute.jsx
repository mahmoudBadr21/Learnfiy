import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import FullPageSpinner from "../../utility/FullPageSpinner"

const PublicRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext)

  if (loading) return <FullPageSpinner />

  if (!user) return children

  if (user.role === "MANAGER" || user.role === "ADMIN") {
    return <Navigate to={"/dashboard"} replace />
  }

  return <Navigate to={"/profile"} replace />
}

export default PublicRoute