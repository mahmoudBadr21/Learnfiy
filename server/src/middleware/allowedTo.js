import { AppError } from "../utils/appError.js"
import { FAIL } from "../utils/httpSatutsText.js"

const allwedTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.currentUser.role)) {
      const error = AppError.create("this role is not authoraized", 401, FAIL)
      return next(error)
    }
    next()
  }
}

export {
  allwedTo
}