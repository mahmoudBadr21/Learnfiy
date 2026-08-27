import api from "../api/axios"

export const logout = async () => {
  try {
    const res = await api.post("/users/logout")
    return res.data.status
  } catch(error) {
    return error.response?.data
  }
}