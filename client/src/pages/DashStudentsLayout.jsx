import { Outlet } from "react-router-dom";

const DashStudentsLayout = () => {
  return (
    <div className="dashStudentsLayout">
      <Outlet />
    </div>
  )
}

export default DashStudentsLayout