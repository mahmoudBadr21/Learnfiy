import { validationResult } from 'express-validator'
import { Course } from '../models/course.models.js'
import { SUCCESS, FAIL, ERROR } from '../utils/httpSatutsText.js'
import { asyncWrapper } from '../middleware/asyncWrapper.js'
import { AppError } from '../utils/appError.js'

const getAllCourses = async (req, res) => {
  const query = req.query
  const limit = + query.limit || 10
  const page = + query.page || 1
  const skip = (page - 1) * limit
  const courses = await Course.find({}, {"__v": false}).limit(limit).skip(skip)
  res.json({status: SUCCESS, data:{courses}})
}

const getCourse = asyncWrapper(
  async (req, res, next) => {
    const course = await Course.findById(req.params.courseId)
    if (!course) {
      const error = AppError.create("course not found", 404, FAIL)
      return next(error)
    }
    return res.json({status: SUCCESS, data:{course}})
  }
)

const addCourse = asyncWrapper(
  async (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const error = AppError.create(errors.array(), 400, FAIL)
      return next(error)
    }

    const fileName = req.file ? req.file.filename : "default-course.png"
    const newCourse = new Course({
      ...req.body,
      image: fileName
    })
    await newCourse.save()

    res.status(201).json({status: SUCCESS, data:{course: newCourse}})
  }
)

const updateCourse = asyncWrapper(
  async (req, res, next) => {
    const courseId = req.params.courseId
    // return found course not updated course
    const course = await Course.findByIdAndUpdate(courseId, {$set: {...req.body}})
    // const course = await Course.updateOne({_id: courseId}, {$set: {...req.body}})
      if (!course) {
        return res.status(404).json({status: FAIL, data: {course: null}})
      }
      return res.status(200).json({status: SUCCESS, data: {course}})
  }
)

const deleteCourse = async (req, res) => {
  const courseId = req.params.courseId
  const course = await Course.findByIdAndDelete(courseId)
  if (!course) {
    const error = AppError.create("course not found", 404, FAIL)
    return next(error)
    // return res.status(404).json({status: FAIL, data: {course: null}})
  }
  return res.status(200).json({status: SUCCESS, data: null})
}

export {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
}