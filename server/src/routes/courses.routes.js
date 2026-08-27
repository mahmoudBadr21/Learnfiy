import express from "express";
import * as coursesController from '../controller/courses.controller.js'
import { validationSchema } from "../middleware/validationSchema.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { allwedTo } from "../middleware/allowedTo.js";
import { userRoles } from "../utils/userRoles.js";
import { enrollCourse, unenrollCourse, checkEnrollment, myCourses } from "../controller/enrollment.controller.js";
import multer from "multer";

const router = express.Router()

const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/courses")
  },
  filename: (req, file, cb) => {
    const ext = file.mimetype.split("/")[1]
    const fileName = `course-${req.body.title}-${Date.now()}.${ext}`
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
  .get(coursesController.getAllCourses)
  .post(
    verifyToken,
    allwedTo(userRoles.MANAGER),
    upload.single("image"),
    coursesController.addCourse,
  );

router.route("/myCourses")
  .get(verifyToken, myCourses)

router.route('/:courseId')
  .get(coursesController.getCourse)
  .patch(validationSchema(), coursesController.updateCourse)
  .delete(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), coursesController.deleteCourse)

router.route("/:courseId/enroll")
  .post(verifyToken, enrollCourse)

router.route("/:courseId/check-enrollment")
  .get(verifyToken, checkEnrollment)

router.route("/:courseId/unenroll")
  .post(verifyToken, unenrollCourse)

export {
  router
}