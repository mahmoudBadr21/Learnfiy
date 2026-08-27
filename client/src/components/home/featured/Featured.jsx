import { useState, useEffect } from 'react'
import CourseCard from '../../../common/courseCard/CourseCard'

const Featured = ({ data }) => {
    const [featured, setFeatured] = useState([])
    const {courses} = data

  useEffect (() => {
    if (courses.length){
      const shuffled = [...courses].sort(() => 0.5 - Math.random())
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFeatured(shuffled.slice(0,3))
    }
  }, [courses])

  return (
    <section className='featured container marBottom'>
      <h2 className='main-title '>featured</h2>
      <div className="cateSec-content girdRepeat">
        {
          featured.map((value) => {
            return(
              <CourseCard key={value._id} id={value._id} image={value.image} title={value.title} description={value.description} level={value.level} price={value.price} />
            )
          })
        }
      </div>
    </section>
  )
}

export default Featured