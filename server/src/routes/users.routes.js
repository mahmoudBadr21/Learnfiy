import express from 'express'
import multer from 'multer'
import * as usersController from '../controller/users.controller.js'
import { verifyToken } from '../middleware/verifyToken.js'
import { AppError } from '../utils/appError.js'
import { FAIL } from '../utils/httpSatutsText.js'
import { userRoles } from '../utils/userRoles.js'
import { allwedTo } from "../middleware/allowedTo.js";

const router = express.Router()

const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/users")
  },
  filename: (req, file, cb) => {
    const ext = file.mimetype.split("/")[1]
    const fileName = `user-${Date.now()}.${ext}`
    cb(null, fileName)
  }
})

const fileFilter = (req, file, cb) => {
  const imageType = file.mimetype.split("/")[0]
  if (imageType === "image") {
    return cb(null, true)
  } else {
    return cb(AppError.create("file must be an image", 400, FAIL), false)
  }
}

const upload = multer({storage: diskStorage, fileFilter: fileFilter})

router.route("/")
  .get(verifyToken, usersController.getAllUsers)

router.route("/register")
    .post(upload.single("avatar"), usersController.register)

router.route("/login")
    .post(usersController.login)

router.route("/changePassword")
    .post(verifyToken, usersController.changePassword)

router.route("/updateRole")
    .patch(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), usersController.updateRole)

router.route("/logout")
    .post(verifyToken, usersController.logout)

router.route("/me")
    .get(verifyToken, usersController.getMe)

export {
  router
}