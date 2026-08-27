import "./dashboardNavbar.css";
import { useContext } from 'react'
import { AuthContext } from "../../../../auth/context/AuthContext";
import { getAvaterUrl } from "../../../../utility/getAvaterUrl";
import { IoNotifications } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";

const DashboardNavbar = () => {
  const { user } = useContext(AuthContext)
  return (
    <header className="dashboard-navbar flexBetween">
      <div className="navbar-left">
        <h2>Welcome Back 👋</h2>
        <p>Manage your platform easily</p>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <FaSearch />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="notification-btn">
          <IoNotifications size={22} />
        </button>

        <div className="profile-box">
          <img src={getAvaterUrl(user.avatar || "profile.png")} alt={`img-${user.avatar}`} />

          <div>
            <h4>{user.firstName}</h4>
            <span>{user.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
