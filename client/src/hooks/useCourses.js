import { useEffect, useState } from "react"
import api from "../api/axios"

function useCourses() {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    api.get("/courses")
      .then(res => setCourses(res.data.data.courses))
      .catch(err => console.log(err))
  }, [])
  return courses
}

export default useCourses