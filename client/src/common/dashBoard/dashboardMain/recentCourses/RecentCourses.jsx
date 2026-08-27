import './recentCourses.css'
import useFetch from '../../../../hooks/useFetch';
import FullPageSpinner from '../../../../utility/FullPageSpinner';

const RecentCourses = () => {
  const { data, loading, error } = useFetch("/dashboard/recentCourses")
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;
  const { courses } = data
  
  return (
    <table className="dashboard-table">
      <thead>
        <tr>
          <th>Course</th>
          <th>Students</th>
          <th>Rating</th>
        </tr>
      </thead>

      <tbody>
        {courses.map((course, index) => (
          <tr key={index}>
            <td>{course.course}</td>
            <td>{course.students}</td>
            <td>⭐ {Number(course.rating).toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecentCourses