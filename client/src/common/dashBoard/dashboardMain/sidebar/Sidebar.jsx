import "./sidebar.css";
import { useContext } from 'react'
import { AuthContext } from '../../../../auth/context/AuthContext'
import { NavLink, useNavigate } from "react-router-dom"
import { MdDashboard, MdOutlineSchool, MdOutlineAnalytics, MdLogout } from "react-icons/md";
import { logout } from "../../../../utility/logout";
import { FaUserGraduate, FaUserCircle } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";

const DashboardSidebar = () => {
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    const res = await logout()
    if(res === "success") {
      setUser(null)
      navigate("/login")
    }
  }
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-logo">
        <h2>
          Learn
          <span>ify</span>
        </h2>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard" end className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}>
          <MdDashboard size={24} />
          Dashboard
        </NavLink>

        <NavLink to="/dashboard/courses" className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}>
          <MdOutlineSchool size={24} />
          Courses
        </NavLink>

        <NavLink to="/dashboard/students" className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}>
          <FaUserGraduate size={22} />
          Students
        </NavLink>

        <button className="menu-item" onClick={() => navigate("/profile")}>
          <MdOutlineAnalytics size={24} />
          Profile
        </button>

        <NavLink to="/dashboard/analytics" className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}>
          <FaUserCircle size={22} />
          Analytics
        </NavLink>

        <NavLink to="/dashboard/settings" className={({ isActive }) => (isActive ? "menu-item active" : "menu-item")}>
          <IoSettingsSharp size={22} />
          Settings
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={() => handleLogout()}>
          <MdLogout size={22} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
