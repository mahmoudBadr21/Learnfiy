import './navbar.css'
import { useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom"
import { FaUserAlt } from "react-icons/fa";
import { AuthContext } from '../../auth/context/AuthContext';
import { IoMdLogOut } from "react-icons/io";
import { logout } from '../../utility/logout';
import { getAvaterUrl } from '../../utility/getAvaterUrl';

const Navbar = ({isTopOfPage}) => {
  const { user, setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    const res = await logout()
    if(res === "success") {
      setUser(null)
      navigate("/login")
    }
  }

  return (
    <section
      className={`navbar flexBetween ${isTopOfPage ? "" : "spcBackground"}`}
    >
      <div className="logo">
        <Link to={"/"}>
          <h2>
            Learn<span className="primary-color">ify</span>
          </h2>
        </Link>
      </div>

      <nav className="nav-links">
        <ul className="flexBetween">
          <li>
            <NavLink
              to={"/courses"}
              className={({ isActive }) => (isActive ? "active-nav" : "")}
            >
              Courses
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/categories"}
              className={({ isActive }) => (isActive ? "active-nav" : "")}
            >
              Categories
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="navLogin flexBetween">
        <NavLink
          to={"/login"}
          className={({ isActive }) => (isActive ? "active-nav" : "")}
        >
          {
            user ? (
              <div className="imageAvatar">
                <img src={getAvaterUrl(user.avatar || "profile.png")} alt={`img-${user.avatar}`} />
              </div>
            ) : (
              <FaUserAlt className="login-icon" />
            )
          }
        </NavLink>

        {
          user && (
            <IoMdLogOut className="logout-icon" onClick={() => handleLogout()}/>
          )}
      </div>
    </section>
  );
}

export default Navbar