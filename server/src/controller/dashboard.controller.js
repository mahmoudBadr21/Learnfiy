import mongoose from "mongoose";
import { asyncWrapper } from "../middleware/asyncWrapper.js";
import { Course } from "../models/course.models.js";
import { User } from '../models/user.models.js'
import { Enrollment } from "../models/enrollment.model.js";
import { userRoles } from "../utils/userRoles.js";
import { SUCCESS, FAIL } from "../utils/httpSatutsText.js";
import { AppError } from '../utils/appError.js'

export const getDashboardStats = asyncWrapper(
  async (req, res, next) => {
    const totalCourses = await Course.countDocuments()
    const totalStudents = await User.countDocuments({ role: userRoles.USER })
    const totalEnrollments = await Enrollment.countDocuments();

    const courses = await Course.find();
    const avgRating = courses.length > 0 ? (
      courses.reduce((sum, course) => sum +course.rating, 0) /courses.length).toFixed(1)
  : 0;
  res.status(200).json({
    satuts: SUCCESS,
    data: {
    stats: {
      totalCourses, totalStudents, totalEnrollments, avgRating,
    },
  }});
  }
)

export const getDashboardAnalytics = asyncWrapper(async (req, res, next) => {
  const studentsGrowth = await User.aggregate([
    { $match: { role: userRoles.USER } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        student: { $sum: 1 },
      },
    },
    {
      $sort: { "_id.year": 1, "_id.month": 1 },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: {
          $arrayElemAt: [
            ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",],
            { $subtract: ["$_id.month", 1] },
          ],
        },
        students: "$student",
      },
    },
    {
      $project: {
        year: 1,
        month: 1,
        students: 1,
        date: {
          $concat : ["$month", " ", { $toString: "$year" }]
        }
      }
    },
  ]);

  const categories = await Course.aggregate([
    {
      $group: {
        _id: "$category.name",
        value: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        value: 1,
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: {
      studentsGrowth,
      categories,
    },
  });

});

export const getRecentCourses = asyncWrapper(async (req, res, next) => {
  const courses = await Course.aggregate([
    {
      $lookup: {
        from: "enrollments",
        localField: "_id",
        foreignField: "courseId",
        as: "enrollments"
      }
    },
    {
      $project: {
        course: "$title",
        students: { $size: "$enrollments" },
        rating: 1
      }
    },
    {
        $sort: { students: -1 }
      },
      {
        $limit: 5
      }
  ])

  res.status(200).json({
    success: true,
    data: {
      courses,
    },
  });
})

export const getCoursesDashboard = asyncWrapper(async (req, res, next) => {
  const courses = await Course.aggregate([
    {
      $lookup: {
        from: "enrollments",
        localField: "_id",
        foreignField: "courseId",
        as: "enrollments"
      }
    },
    {
      $addFields: {
        students: { $size: "$enrollments" },
      },
    },
    {
    $project: {
      enrollments: 0,
    },
  },
  ])
  res.status(200).json({
    success: true,
    data: {
      courses,
    },
  });
})

export const getStudents = asyncWrapper(async (req, res, next) => {
  const { search, sort } = req.query;

  const pipeline = [
    { $match: { role: userRoles.USER } },
    {
      $lookup: {
        from: "enrollments",
        localField: "_id",
        foreignField: "userId",
        as: "enrollments",
      },
    },
    {
      $addFields: {
        enrolledCoursesCount: { $size: "$enrollments" },
        fullName: { $concat: ["$firstName", " ", "$lastName"] },
      },
    },
    {
      $project: {
        enrollments: 0,
        password: 0,
        token: 0,
        updatedAt: 0,
      },
    },
  ];

  if (search) {
    pipeline.splice(1, 0, {
      $match: {
        $or: [
          { firstName: { $regex: search, $options: "i" } },
          { lastName: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      },
    });
  }

  if (sort === "mostCourses") {
    pipeline.push({ $sort: { enrolledCoursesCount: -1 } });
  } else if (sort === "newest") {
    pipeline.push({ $sort: { createdAt: -1 } });
  }

  const students = await User.aggregate(pipeline);
  res.status(200).json({
    success: true,
    data: {
      students,
    },
  });
})

export const getStudentWithCourses = asyncWrapper(async (req, res, next) => {
  const { userId } = req.params;

  const student = await User.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(userId),
        role: userRoles.USER,
      },
    },
    {
      $lookup: {
        from: "enrollments",
        localField: "_id",
        foreignField: "userId",
        as: "enrollments",
      },
    },
    {
      $lookup: {
        from: "courses",
        localField: "enrollments.courseId",
        foreignField: "_id",
        as: "enrolledCourses",
      },
    },
    {
      $project: {
        enrollments: 0,
        password: 0,
        token: 0,
        updatedAt: 0,
      },
    },
  ]);
  res.status(200).json({
    success: true,
    data: {
      student
    },
  });
});

export const getFullAnalytics = asyncWrapper(async (req, res, next) => {
  const studentsGrowth = await User.aggregate([
    { $match: { role: userRoles.USER } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        student: { $sum: 1 },
      },
    },
    {
      $sort: { "_id.year": 1, "_id.month": 1 },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: {
          $arrayElemAt: [
            ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",],
            { $subtract: ["$_id.month", 1] },
          ],
        },
        students: "$student",
      },
    },
    {
      $project: {
        year: 1,
        month: 1,
        students: 1,
        date: {
          $concat : ["$month", " ", { $toString: "$year" }]
        }
      }
    },
  ]);

  const categories = await Course.aggregate([
    {
      $group: {
        _id: "$category.name",
        value: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        value: 1,
      },
    },
  ]);

  const topCourses = await Course.aggregate([
    {
      $lookup: {
        from: "enrollments",
        localField: "_id",
        foreignField: "courseId",
        as: "enrollments"
      }
    },
    {
      $project: {
        course: "$title",
        students: { $size: "$enrollments" },
        rating: 1
      }
    },
    {
        $sort: { students: -1 }
      },
      {
        $limit: 5
      }
  ])

  const currentDate = new Date();

  const startOfCurrentMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  );

  const endOfCurrentMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
    23,
    59,
    59,
  );

  const startOfPreviousMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 1,
    1,
  );

  const endOfPreviousMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    0,
    23,
    59,
    59,
  );

  const currentMonth = await Enrollment.countDocuments({
    createdAt: {
      $gte: startOfCurrentMonth,
      $lte: endOfCurrentMonth,
    },
  });

  const previousMonth = await Enrollment.countDocuments({
    createdAt: {
      $gte: startOfPreviousMonth,
      $lte: endOfPreviousMonth,
    },
  });

  let growthThisMonth = 0;

  if (previousMonth === 0) {
    growthThisMonth = currentMonth > 0 ? 100 : 0;
  } else {
    growthThisMonth = Number(
      (((currentMonth - previousMonth) / previousMonth) * 100).toFixed(1),
    );
  }

  const bestRatedCourse = await Course.findOne().sort({ rating: -1 }).select("title");

  res.status(200).json({
    success: true,
    data: {
      studentsGrowth,
      categories,
      topCourses,
      growthThisMonth,
      bestRatedCourse
    },
  });

});