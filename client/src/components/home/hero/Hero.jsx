import './hero.css'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='hero flexBetween'>
      <div className="hero-content container">
        <h1>Learn New Skills & Build Your Futures</h1>
        <p>Explore high quality courses and<br /><span className='accent-color'>Start</span> your journey in tech today</p>
        <Link to={"/courses"}>
          <button className="btn">Explore Courses</button>
        </Link>
      </div>
    </section>
  )
}

export default Hero