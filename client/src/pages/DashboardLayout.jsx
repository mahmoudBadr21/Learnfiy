import { Outlet } from "react-router-dom";
import DashboardSidebar from "../common/dashBoard/dashboardMain/sidebar/Sidebar";
import DashboardNavbar from "../common/dashBoard/dashboardMain/dashboardNavbar/DashboardNavbar";

const DashboardLayout = () => {
  return (
    <section className="dashboard">
      <DashboardSidebar />
      <main className="dashboard-main">
        <DashboardNavbar />
        <Outlet />
      </main>
    </section>
  );
};

export default DashboardLayout;