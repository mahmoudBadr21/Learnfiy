import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    name: {
      type: String,
      required: true,
      enum: ["Frontend", "Backend", "Mobile", "Other"]
    },
    icon: {
      type: String,
      required: true,
      enum: ["code", "server", "mobile", "laptop"],
      default: "code",
    }
  },
  image: {
    type: String,
    default: "uploads/courses/default-course.png"
  },
  level: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    default: "Beginner",
  },
  instructor: {
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  rating: {
    type: Number,
    default: 0,
  },
},{timestamps: true})

const Course = mongoose.model("Course", courseSchema)

export {
  Course
}