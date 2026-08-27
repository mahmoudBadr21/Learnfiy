import CourseCard from '../../../common/courseCard/CourseCard'

const TopRate = ({ data, error }) => {
  const {courses} = data
  // eslint-disable-next-line react-hooks/purity
  const topRateCourses = courses.filter(course => course.rating > 4).sort(() => 0.5 - Math.random()).slice(0,3)

  if (error) return <p className='load-error'>Error in load</p>
  return (
    <section className='topRate container marBottom'>
      <h2 className='main-title '>top rated</h2>
      <div className="cateSec-content girdRepeat">
        {
          topRateCourses.map((value) => {
            return(
              <CourseCard key={value._id} id={value._id} image={value.image} title={value.title} description={value.description} level={value.level} price={value.price} />
            )
          })
        }
      </div>
    </section>
  )
}

export default TopRate