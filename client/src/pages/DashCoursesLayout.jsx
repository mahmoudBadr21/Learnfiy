import { Outlet } from "react-router-dom";

const DashCoursesLayout = () => {
  return (
    <div className="dashCoursesLayout">
      <Outlet />
    </div>
  )
}

export default DashCoursesLayout