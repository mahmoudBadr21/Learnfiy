import './profile.css'
import { useContext } from 'react'
import { useNavigate } from "react-router-dom"
import { AuthContext } from '../../auth/context/AuthContext'
import { getAvaterUrl } from '../../utility/getAvaterUrl'
import { logout } from '../../utility/logout';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react'
import 'swiper/css'
import { sliderSettings } from '../../utility/sliderSettings'
import useFetch from '../../hooks/useFetch'
import FullPageSpinner from '../../utility/FullPageSpinner'
import CourseCard from '../courseCard/CourseCard'
import { IoMdLogOut } from "react-icons/io";
import { TbArrowsExchange } from "react-icons/tb";
import { FaArrowCircleLeft, FaArrowCircleRight } from "react-icons/fa";

const Profile = () => {
  const { user, setUser } = useContext(AuthContext)
  const { data, loading, error } = useFetch("/courses/myCourses")
  const navigate = useNavigate()
  
  const handleLogout = async () => {
    const res = await logout()
    if(res === "success") {
      setUser(null)
      navigate("/login")
    }
  }

  if (loading) return <FullPageSpinner />
  if (error) return <p className='load-error'>Error in load</p>

  const { courses } = data
  return (
    <section className='profile'>
      <div className="profileHeader">
        <img src={getAvaterUrl(user.avatar || "profile.png")} alt={`img-${user.avatar}`} />
      </div>

      <div className="profileContent container">
        <h3 className='userName'>{user.firstName} {user.lastName}</h3>
        <h5 className='userEmail'>{user.email}</h5>
        <h5 className='userId'>{user.role}-{user.id}</h5>
        
        <button className='btn' onClick={() => handleLogout()}>Logout <IoMdLogOut size={20} /></button>
        <button className='btn changePassBtn' onClick={() => navigate("/changePassword")}>Change Password <TbArrowsExchange size={20} /></button>

        {!data &&
          <div className="courseCards">
            <h3 className='courEnrolled'>Courses Enrolled</h3>
            <Swiper {...sliderSettings}>
              <SliderButtons />
              {
                courses.map((course, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <CourseCard
                        key={course._id}
                        id={course._id}
                        image={course.image}
                        title={course.title}
                        description={course.description}
                        level={course.level}
                        price={course.price}
                      />
                    </SwiperSlide>
                  );
                })
              }
            </Swiper>
          </div>
        }
      </div>
    </section>
  )
}

export default Profile

const SliderButtons = () => {
  const swiper = useSwiper();
  return (
    <>
      <div className="prods-buttons">
        <button onClick={() => swiper.slidePrev()}><FaArrowCircleLeft /></button>
        <button onClick={() => swiper.slideNext()}><FaArrowCircleRight /></button>
      </div>
    </>
  )
}