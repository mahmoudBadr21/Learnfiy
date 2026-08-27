import { asyncWrapper } from "../middleware/asyncWrapper.js";
import { User } from "../models/user.models.js";
import { AppError } from "../utils/appError.js";
import { SUCCESS, FAIL, ERROR } from '../utils/httpSatutsText.js'
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import { genarateJWT } from "../utils/genarateJWT.js";

const getAllUsers = asyncWrapper(async (req, res) => {
  const query = req.query
  const limit = +query.limit || 10
  const page = +query.page || 1
  const skip = (page - 1) * limit

  const users = await User.find({}, {"__v": false, "password": false})
  return res.json({status: SUCCESS, data:{users}})
})

const register = asyncWrapper(async (req, res, next) => {
  const {firstName, lastName, email, password, role} = req.body

  const oldUser = await User.findOne({email: email})
  if (oldUser) {
    const error = AppError.create("user already exists", 400, FAIL)
    return next(error)
  }

  // password hashing
  const hashedPassword = await bcrypt.hash(password, 10)
  const fileName = req.file ? req.file.filename : "profile.png"

  const newUser = new User({
    firstName,
    lastName,
    email,
    password : hashedPassword,
    role,
    avatar: fileName
  })

  const token = await genarateJWT({
    id: newUser._id,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    avatar: newUser.avatar,
    email: newUser.email,
    role: newUser.role,
  });
  
  res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    })
  await newUser.save()

  res.status(201).json({status: SUCCESS, data: { token,
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role
      }
    }
  })
})

const changePassword = asyncWrapper(async (req, res, next) => {
  const {id, currentPass, newPass, confirmNewPass} = req.body
  const user = await User.findOne({_id: id})
  if (!user) {
    const error = AppError.create("user not found", 404, FAIL)
    return next(error)
  }

  const matchPassword = await bcrypt.compare(currentPass, user.password)
  if (!matchPassword) {
    const error = AppError.create("current password is incorrect", 400, FAIL)
    return next(error)
  }

  if (newPass !== confirmNewPass) {
    const error = AppError.create("password is not identical", 400, FAIL)
    return next(error)
  }

  const isSamePassword = await bcrypt.compare(newPass, user.password)
  if (isSamePassword) {
    const error = AppError.create("new password must be different", 400, FAIL)
    return next(error)
  }

  const hashedNewPassword = await bcrypt.hash(newPass, 10)
  user.password = hashedNewPassword

  await user.save()
  res.status(200).json({ status: "success", user });
})

const login = asyncWrapper(async (req, res, next) => {
  const {email, password} = req.body
  if (!email || !password) {
    const error = AppError.create("email and password is required", 400, FAIL)
    return next(error)
  }

  const user = await User.findOne({email: email})
  if (!user) {
    const error = AppError.create("user not found", 404, FAIL)
    return next(error)
  }

  const matchPassword = await bcrypt.compare(password, user.password)
  if (!matchPassword) {
    const error = AppError.create("password is failed", 400, FAIL)
    return next(error)
  }

  if (user && matchPassword) {
    const token = await genarateJWT({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      email: user.email,
      role: user.role,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    })
    res.status(200).json({status: SUCCESS, data: { token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    }
  })
  }
})

const updateRole = asyncWrapper(async (req, res, next) => {
  const { email, role } = req.body;
  if (!email || !role) {
    const error = AppError.create("email and role is required", 400, FAIL)
    return next(error)
  }

  const user = await User.findOne({email: email})
  if (!user) {
    const error = AppError.create("user not found", 404, FAIL)
    return next(error)
  }

  const lastRole = user.role
  if (role === lastRole) {
    const error = AppError.create(`this user is already ${lastRole}`, 400, FAIL)
    return next(error)
  }

  user.role = role
  await user.save()
  res.status(200).json({ status: "success", user });
})

const logout = asyncWrapper(async (req, res) => {
  res.clearCookie("token")
  res.status(200).json({status: SUCCESS})
})

const getMe = asyncWrapper(async (req, res) => {
  res.status(200).json({status: SUCCESS, data: req.currentUser})
})

export {
  getAllUsers,
  changePassword,
  updateRole,
  register,
  login,
  logout,
  getMe
}