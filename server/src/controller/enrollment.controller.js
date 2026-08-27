import { asyncWrapper } from "../middleware/asyncWrapper.js";
import { Course } from "../models/course.models.js";
import { Enrollment } from "../models/enrollment.model.js";
import { FAIL, SUCCESS } from "../utils/httpSatutsText.js";
import { AppError } from "../utils/appError.js";

const enrollCourse = asyncWrapper(
  async (req, res, next) => {
    const userId = req.currentUser.id
    const {courseId} = req.params
    const course = await Course.findById(courseId)

    if (!course) {
      const error = AppError.create("course not found", 404, FAIL)
      return next(error)
    }

    const alreadyEnrolled = await Enrollment.findOne({userId, courseId})
    if (alreadyEnrolled) {
      const error = AppError.create("already enrolled", 400, FAIL)
      return next(error)
    }

    await Enrollment.create({userId, courseId})
    res.status(201).json({satuts: SUCCESS, data: {message:"enrolled successfully"}})
  }
)

const unenrollCourse = asyncWrapper(
  async (req, res, next) => {
    const userId = req.currentUser.id
    const {courseId} = req.params
    const course = await Course.findById(courseId)

    if (!course) {
      const error = AppError.create("course not found", 404, FAIL)
      return next(error)
    }

    const alreadyEnrolled = await Enrollment.findOne({userId, courseId})
    if (alreadyEnrolled) {
      await Enrollment.deleteOne({userId, courseId})
      res.status(201).json({satuts: SUCCESS, data: {message: "unenrolled successfully"}})
    }
  }
)

const checkEnrollment = asyncWrapper(
  async (req, res, next) => {
    const userId = req.currentUser.id
    const { courseId } = req.params

    const enrollment = await Enrollment.findOne({ userId, courseId })

    res.json({ status: SUCCESS, data: { isEnrolled: !!enrollment } })
  }
)

const myCourses = asyncWrapper(
  async (req, res) => {
    const userId = req.currentUser.id
  
    const enrollments = await Enrollment.find({ userId }).populate({
      path: "courseId",
      populate: [
        {
          path: "category",
        },
        {
          path: "instructor",
        },
      ],
    });

    const courses = enrollments.map((enrollment) => enrollment.courseId);

    res.json({ status: SUCCESS, data: { courses } })
  }
)

export {
  enrollCourse,
  unenrollCourse,
  checkEnrollment,
  myCourses
}