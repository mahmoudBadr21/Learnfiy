import './dashboardCharts.css'
import useFetch from '../../../../hooks/useFetch';
import FullPageSpinner from '../../../../utility/FullPageSpinner';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
const COLORS = [ "#1F6F5F", "#2d997e", "#14b8a6", "#183a38", "#121c35" ];

const DashboardCharts = () => {
  const { data, loading, error } = useFetch("/dashboard/analyticsDashboard")
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;
  const { studentsGrowth } = data
  const { categories } = data
  
  return (
    <section className="dashboard-charts">
      <div className="chart-card">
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
              {
                categories.map((item, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))
              }
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default DashboardCharts