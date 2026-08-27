import './footer.css'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaYoutube, FaAngleDoubleRight, FaMapMarked, FaClock, FaPhoneAlt } from "react-icons/fa"

const Footer = () => {
  const marRightStyle = {marginRight: "30px"}
  return (
    <footer>
      <div className='footer container girdRepeat'>
        <div className="box">
          <Link to={"/"}>
            <h3>
              Learn<span className="primary-color">ify</span>
            </h3>
          </Link>
          <ul className="social">
            <li>
              <a href="#" className="facebook">
                <FaFacebookF />
              </a>
            </li>
            <li>
              <a href="#" className="twitter">
                <FaTwitter />
              </a>
            </li>
            <li>
              <a href="#" className="youtube">
                <FaYoutube />
              </a>
            </li>
          </ul>
          <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, fugiat.</p>
        </div>
        <div className="box">
          <ul className="links">
            <li><FaAngleDoubleRight className='footerIcon' /><a href="#">Important Link 1</a></li>
            <li><FaAngleDoubleRight className='footerIcon' /><a href="#">Important Link 2</a></li>
            <li><FaAngleDoubleRight className='footerIcon' /><a href="#">Important Link 3</a></li>
            <li><FaAngleDoubleRight className='footerIcon' /><a href="#">Important Link 4</a></li>
            <li><FaAngleDoubleRight className='footerIcon' /><a href="#">Important Link 5</a></li>
          </ul>
        </div>
        <div className="box">
          <div className="line">
            <FaMapMarked size={26} style={marRightStyle} />
            <div className="info">Egypt, Giza, Inside The Sphinx, Room Number 21</div>
          </div>
          <div className="line">
            <FaClock size={24} style={marRightStyle} />
            <div className="info">Support Hours From 01:00 to 24:00</div>
          </div>
          <div className="line">
            <FaPhoneAlt size={24} style={marRightStyle} />
            <div className="info">
              <span>+201020092209</span>
              <span>+201225188277</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer