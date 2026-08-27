import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    require: true
  }
  },{timestamps: true})

enrollmentSchema.index(
  { userId: 1, courseId: 1 },
  { unique: true }
)

const Enrollment = mongoose.model("Enrollment", enrollmentSchema)

export {
  Enrollment
}