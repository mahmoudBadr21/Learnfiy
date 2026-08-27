import './dashBoard.css'
import DashboardCharts from './dashboardCharts/DashboardCharts'
import DashboardStats from './dashboardStats/DashboardStats'
import RecentCourses from './recentCourses/RecentCourses'

const DashBoard = () => {
  return (
    <section className='dashBoard'>
      <DashboardStats />
      <DashboardCharts />
      <RecentCourses />
    </section>
  )
}

export default DashBoard