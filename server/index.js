import express from 'express'
import mongoose from 'mongoose'
import dotenv from "dotenv";
import cors from "cors";
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { ERROR } from './src/utils/httpSatutsText.js';
import { router as coursesRouter } from './src/routes/courses.routes.js'
import { router as usersRouter } from './src/routes/users.routes.js';
import { router as dashboardRouter } from './src/routes/dashboard.route.js';
import cookieParser from 'cookie-parser';

dotenv.config({
  path: './src/utils/.env',
  quiet: true
});
const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
app.use('/uploads', express.static(join(__dirname, "uploads")))

const url = process.env.MONGO_URI
mongoose.connect(url).then(() => console.log("mongodb server started"))

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/api/courses', coursesRouter) // /api/courses
app.use('/api/users', usersRouter) // /api/users
app.use('/api/dashboard', dashboardRouter) // /api/dashboard

// global middleware for not found router
app.use((req, res) => {
  console.log("global middleware for not found router");
  return res.status(404).json({status: ERROR, message: "this resourse not found"})
})

// global error handler
app.use((err, req, res, next) => {
  console.log("global error handler");
  return res.status(err.statusCode || 500).json(({status: err.statusText || ERROR, message: err.message, code: err.statusCode || 500, data: null}))
})

app.listen(process.env.PORT || 5001, () => {
  console.log("listening on port 5001");
})