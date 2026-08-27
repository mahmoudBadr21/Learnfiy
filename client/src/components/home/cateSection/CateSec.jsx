import './cateSec.css'
import { useNavigate } from 'react-router-dom'
import { FaCode, FaServer, FaMobileAlt, FaLaptopCode  } from "react-icons/fa"

const CateSec = ({ data, error }) => {
  const navigate = useNavigate()
  const {courses} = data

  const catList = [
    ...new Map(
      courses.map((course) => [
        course.category.name,
        {
          name: course.category.name,
          icon: course.category.icon,
        },
      ]),
    ).values(),
  ];

  const iconsMap = {
    code: FaCode,
    server: FaServer,
    mobile: FaMobileAlt,
    laptop: FaLaptopCode,
  }

  const handelCate = (cate) => {
    navigate(`/categories?category=${cate.trim().toLowerCase()}`)
  }
  if (error) return <p className='load-error'>Error in load</p>
  return (
    <section className='cateSec container marBottom'>
      <h2 className='main-title'>Categories</h2>
      <div className="cateSec-content flexBetween">
        {
          catList.map((cat, index) => {
            const Icon = iconsMap[cat.icon]
            return(
              <div className="cateSec-card flexBetween" key={index} onClick={() => handelCate(cat.name)}>
                <span><Icon /></span>
                <span>{cat.name}</span>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default CateSec