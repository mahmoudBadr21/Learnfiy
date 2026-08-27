import "./courses.css"
import useCourses from "../../hooks/useCourses"
import { useSearchParams } from "react-router-dom"
import CourseCard from "../../common/courseCard/CourseCard"

const Courses = () => {
  const courses = useCourses()
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search")

  return (
    <section className="courses container marBottom">
      <h2 className='main-title'>courses</h2>
      <div className="courseCards girdRepeat">
        {
        courses.map(course => {
          if (
            search === null ||
            search === course.title.toLowerCase()
          ) {
          return (
            <CourseCard
              key={course._id}
              id={course._id}
              image={course.image}
              title={course.title}
              description={course.description}
              level={course.level}
              price={course.price}
            />
          );
        }
        })
      }
      </div>
    </section>
  )
}

export default Courses
