import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { allwedTo } from "../middleware/allowedTo.js";
import { userRoles } from "../utils/userRoles.js";
import { getCoursesDashboard, getDashboardAnalytics, getDashboardStats, getFullAnalytics, getRecentCourses, getStudents, getStudentWithCourses } from "../controller/dashboard.controller.js";

const router = express.Router()

router.route("/stats")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getDashboardStats)

router.route("/analyticsDashboard")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getDashboardAnalytics)

router.route("/recentCourses")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getRecentCourses)

router.route("/CoursesDashboard")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getCoursesDashboard)

router.route("/getStudents")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getStudents)

router.route("/getStudents/:userId")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getStudentWithCourses)

router.route("/fullAnalytics")
  .get(verifyToken, allwedTo(userRoles.ADMIN, userRoles.MANAGER), getFullAnalytics)
export {
  router
}