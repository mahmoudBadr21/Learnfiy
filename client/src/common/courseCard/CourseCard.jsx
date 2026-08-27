import './courseCard.css'
import { getImgCourseUrl } from "../../utility/getImgCourseUrl"
import { useNavigate } from "react-router-dom"

const CourseCard = ({ id, image, title, description, level, price }) => {
  const navigate = useNavigate()
  return (
    <div className="courseCard" onClick={() => navigate(`/courseDetails?id=${id}`)}>
      <div className="courseImage">
        <img src={getImgCourseUrl(image)} alt={`${title}-course`} />
      </div>

      <div className="cardContent">
        <h4 className="courseTitle">{title}</h4>
        <p className="courseDesc">{description}</p>
        <div className="courseOther flexBetween">
          <div className="level">{level}</div>
          <div className="price"><span className="signDollar">$</span>{price}</div>
        </div>
      </div>

    </div>
  )
}

export default CourseCard