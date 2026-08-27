import useFetch from '../../../hooks/useFetch';
import FullPageSpinner from '../../../utility/FullPageSpinner';
import {
  ResponsiveContainer, XAxis, YAxis, Tooltip,
  LineChart, Line,
  PieChart, Pie, Cell,
  BarChart, Bar, CartesianGrid,
} from "recharts";
import { FaFire, FaStar } from "react-icons/fa";
import { IoTrendingUp } from "react-icons/io5";
const COLORS = [ "#1F6F5F", "#2d997e", "#14b8a6", "#183a38", "#121c35" ];
import CountUpModule from "react-countup";
const CountUp = CountUpModule.default;

const AnalyticsDashboard = () => {
  const { data, loading, error } = useFetch("/dashboard/fullAnalytics");
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;
  console.log(data);
  
  const { studentsGrowth } = data;
  const { categories } = data;
  const {topCourses} = data
  

  const AnalyticsStats = [
    {
      title: "Popular",
      value: topCourses[0].course,
      icon: <FaFire size={34} />,
      isDecimal: false,
    },
    {
      title: "Growth",
      value: data.growthThisMonth,
      icon: <IoTrendingUp size={34} />,
      isDecimal: true,
    },
    {
      title: "Best Rated",
      value: data.bestRatedCourse.title,
      icon: <FaStar size={34} />,
      isDecimal: false,
    },
  ];

  return (
    <div className="AnalyticsDashboard">
      <div className="dashboard-stats">
        {AnalyticsStats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-top flexBetween">
              <div className="stat-icon">{item.icon}</div>
            </div>

            <div className="stat-info">
              <h3>
                {item.isDecimal ? (
                  <CountUp
                    end={Number(item.value) || 0}
                    duration={2}
                    decimals={1}
                    suffix="%"
                  />
                ) : (
                  <span>{item.value}</span>
                )}
              </h3>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-charts">
        <div className="chart-card">
          <h3>Top Enrolled Courses</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={topCourses}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="course" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="students"  fill="var(--primary)" activeBar={{ fill: "var(--secondary)", stroke: "var(--accent)" }} radius={[20, 20, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Courses Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categories}
                dataKey="value"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={90}
              >
                {categories.map((item, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card" style={{marginTop: 20}}>
        <h3>Students Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={studentsGrowth}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="students"
              stroke="var(--primary)"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{
                r: 6,
                fill: "var(--accent)",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsDashboard