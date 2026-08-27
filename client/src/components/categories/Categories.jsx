import './categories.css'
import useCourses from "../../hooks/useCourses"
import { useSearchParams } from 'react-router-dom'
import CourseCard from '../../common/courseCard/CourseCard'

const Categories = () => {
  const courses = useCourses()
  const [searchParams] = useSearchParams()
  const category = searchParams.get("category")

  const filterCourses = category
    ? courses.filter(
        (course) => course.category.name.toLowerCase() === category,
      )
    : [];

  const grouped = courses.reduce((acc, course) => {
    const cat = course.category.name
    if (!acc[cat]) {
      acc[cat] = []
    }
    acc[cat].push(course)
    return acc
  }, {})

  return (
    <section className="categories container marBottom">
      <h2 className="main-title">{category ? `${category}` : "All Courses"}</h2>
      {category ? (
        filterCourses.length === 0 ? (
          <p className='notCourses'>Not courses yet in taht category</p>
        ) : (
          <div className="courseCards girdRepeat">
            {filterCourses.map((course) => (
              <CourseCard
                key={course._id}
                id={course._id}
                image={course.image}
                title={course.title}
                description={course.description}
                level={course.level}
                price={course.price}
              />
            ))}
          </div>
        )
      ) : (
        Object.keys(grouped).map((cat) => (
          <div key={cat}>
            <h3 className="second-title">{cat}</h3>

            <div className="courseCards girdRepeat">
              {grouped[cat].map((course) => (
                <CourseCard
                  key={course._id}
                  id={course._id}
                  image={course.image}
                  title={course.title}
                  description={course.description}
                  level={course.level}
                  price={course.price}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </section>
  );
}

export default Categories