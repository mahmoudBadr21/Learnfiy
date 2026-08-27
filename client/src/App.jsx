import "./App.css";
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./common/navbar/Navbar";
import Footer from "./common/footer/Footer";
import Home from "./pages/Home";
import Courses from "./components/courses/Courses";
import Categories from "./components/categories/Categories";
import CourseDetails from "./components/courseDetails/CourseDetails";
import Login from "./components/login/Login";
import ScrollHandler from "./utility/ScrollHandler";
import ProtectedRoute from "./auth/guards/ProtectedRoute";
import PublicRoute from "./auth/guards/PublicRoute";
import Profile from "./common/profile/Profile";
import DashBoard from "./common/dashBoard/dashboardMain/DashBoard";
import DashboardLayout from "./pages/DashboardLayout";
import CoursesDashboard from "./common/dashBoard/coursesDashboard/CoursesDashboard";
import DashCoursesLayout from "./pages/DashCoursesLayout";
import AddCourse from "./common/dashBoard/coursesDashboard/addCourse/AddCourse";
import StudentsDashboard from "./common/dashBoard/studentsDashboard/StudentsDashboard";
import DashStudentsLayout from "./pages/DashStudentsLayout";
import StudentDetails from "./common/dashBoard/studentsDashboard/stueentDetails/StudentDetails";
import AnalyticsDashboard from "./common/dashBoard/analyticsDashboard/AnalyticsDashboard";
import ChangePassword from "./components/changePassword/ChangePassword";
import SettingsDashboard from "./common/dashBoard/settingsDashboard/SettingsDashboard";

function App() {
  const [isTopOfPage, setIsTopOfPage] = useState(true);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) setIsTopOfPage(true);
      if (window.scrollY !== 0) setIsTopOfPage(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="app">
      {!isDashboard && <Navbar isTopOfPage={isTopOfPage} />}
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courseDetails" element={<CourseDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route element={<ProtectedRoute roles={["ADMIN", "MANAGER"]} />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashBoard />} />

            <Route path="courses" element={<DashCoursesLayout />}>
              <Route index element={<CoursesDashboard />} />
              <Route path="addCourse" element={<AddCourse />} />
            </Route>

            <Route path="students" element={<DashStudentsLayout />}>
              <Route index element={<StudentsDashboard />} />
              <Route path="studentDetails/:studentId" element={<StudentDetails />} />
            </Route>

            <Route path="analytics" element={<AnalyticsDashboard />} />

            <Route path="settings" element={<SettingsDashboard />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
      {!isDashboard && <Footer />}
    </section>
  );
}

export default App;
