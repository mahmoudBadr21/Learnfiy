import "./dashboardStats.css";
import useFetch from "../../../../hooks/useFetch";
import FullPageSpinner from "../../../../utility/FullPageSpinner";
import { MdOutlineSchool } from "react-icons/md";
import { FaUserGraduate } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi";
import { TiStarFullOutline } from "react-icons/ti";
import CountUpModule from "react-countup";
const CountUp = CountUpModule.default;

const DashboardStats = () => {
  const { data, loading, error } = useFetch("/dashboard/stats");
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;
  const {stats} = data;
  const dashboardStats = [
    {
      title: "Total Courses",
      value: stats?.totalCourses,
      icon: <MdOutlineSchool size={34} />,
      isDecimal: false,
    },
    {
      title: "Students",
      value: stats?.totalStudents,
      icon: <FaUserGraduate size={34} />,
      isDecimal: false,
    },
    {
      title: "Enrollments",
      value: stats?.totalEnrollments,
      icon: <HiOutlineUsers size={34} />,
      isDecimal: false,
    },
    {
      title: "Rating",
      value: stats?.avgRating,
      icon: <TiStarFullOutline size={34} />,
      isDecimal: true,
    },
  ];


  return (
    <section className="dashboard-stats">
      {dashboardStats.map((item, index) => (
        <div className="stat-card" key={index}>
          <div className="stat-top flexBetween">
            <div className="stat-icon">{item.icon}</div>
          </div>

          <div className="stat-info">
            <h3>
              <CountUp end={Number(item.value) || 0} duration={2} decimals={item.isDecimal? 1 : 0} />
            </h3>
            <p>{item.title}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default DashboardStats;
