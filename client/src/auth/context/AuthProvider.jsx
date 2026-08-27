import {useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"
import { getMe } from "../../utility/getMe"
import FullPageSpinner from "../../utility/FullPageSpinner"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const checkAuth = async () => {
    setLoading(true)
    try {
      const userData = await getMe()
      setUser(userData)
      return userData
    } catch {
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, loading, checkAuth }}>
      {loading ? <FullPageSpinner /> : children}
    </AuthContext.Provider>
  )
}