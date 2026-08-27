import mongoose from "mongoose";
import validator from 'validator'
import { userRoles } from "../utils/userRoles.js";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    require: true
  },
  lastName: {
    type: String,
    require: true
  },
  email: {
    type: String,
    require: true,
    unique: true,
    validate: [validator.isEmail, 'feiled must be valid email address']
  },
  password: {
    type: String,
    require: true
  },
  token: {
    type: String
  },
  role: {
    type: String,
    enum: [userRoles.USER, userRoles.ADMIN, userRoles.MANAGER],
    default: userRoles.USER
  },
  avatar: {
    type: String,
    default: "profile.png"
  }
},{timestamps: true})

const User = mongoose.model("User", userSchema)

export {
  User
}