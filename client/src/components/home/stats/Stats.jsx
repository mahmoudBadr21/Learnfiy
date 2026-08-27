import './stats.css'
import { FaChalkboardTeacher, FaBook, FaLayerGroup  } from "react-icons/fa"
import { useCountUp } from 'react-countup';

const Stats = () => {
  useCountUp({ ref: "counter-student", start: 250, end: 300, duration: 3, prefix: "+", enableScrollSpy: true});
  useCountUp({ ref: "counter-instructor", start: 0, end: 20, duration: 3, prefix: "+", enableScrollSpy: true });
  useCountUp({ ref: "counter-courses", start: 4, end: 10, duration: 3, prefix: "+", enableScrollSpy: true });
  return (
    <section className="stats flexBetween marBottom">
      <div className="statsGroup">
        <span id="counter-student" className='statsCounter' />
        <span className='statsLable'>Students</span>
      </div>

      <div className="statsGroup">
        <span id="counter-instructor" />
        <span className='statsLable'>Istructors</span>
      </div>

      <div className="statsGroup">
        <span id="counter-courses" />
        <span className='statsLable'>Courses</span>
      </div>
    </section>
  )
}

export default Stats