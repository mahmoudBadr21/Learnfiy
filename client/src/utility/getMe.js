import api from "../api/axios"

// export const getMe = async () => {
//   try {
//     const res = await api.get("/users/me")
//     return res.data.data
//   } catch (error) {
//     return error.response?.data
//   }
// }

export const getMe = async () => {
  const res = await api.get("/users/me")
  return res.data.data
}