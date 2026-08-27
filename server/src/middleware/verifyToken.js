import jwt from 'jsonwebtoken'
import { ERROR } from '../utils/httpSatutsText.js'
import { AppError } from '../utils/appError.js'

const verifyToken = (req, res, next) => {
  // const authHeader = req.headers["Authorization"] || req.headers["authorization"]
  // if (!authHeader) {
  //   const error = AppError.create("token is required", 401, ERROR)
  //   return next(error)
  // }
  // const token = authHeader.split(" ")[1]

  const token = req.cookies.token
  if(!token) {
    const error = AppError.create("token is required", 401, ERROR)
    return next(error)
  }

  try {
    const currentUser = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req.currentUser = currentUser
    next()
  } catch(err) {
    const error = AppError.create("invalid token", 401, ERROR)
    return next(error)
  }
}

export {
  verifyToken
}