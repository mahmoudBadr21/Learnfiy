import "./studentDetails.css"
import { useParams } from 'react-router-dom'
import useFetch from "../../../../hooks/useFetch";
import FullPageSpinner from "../../../../utility/FullPageSpinner";
import { getAvaterUrl } from '../../../../utility/getAvaterUrl';
import CourseCard from "../../../courseCard/CourseCard";

const StudentDetails = () => {
  const { studentId } = useParams()
  const { data, loading, error } = useFetch(`/dashboard/getStudents/${studentId}`,);
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;
  const student = data?.student[0] || {};
  const courses = student.enrolledCourses || [];
  console.log(student);
  console.log(courses);

  return (
    <div className="studentDetails">
      <div className="students-table-wrapper">
        <h3 className="studentDetails-title">Student Info</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined Date</th>
              <th>Avatar</th>
            </tr>
          </thead>

          <tbody>
            <tr key={student._id}>
              <td>
                {student.firstName} {student.lastName}
              </td>

              <td>{student.email}</td>

              <td>{new Date(student.createdAt).toLocaleDateString()}</td>

              <td>
                <img
                  src={getAvaterUrl(student.avatar || "profile.png")}
                  alt={`img-${student.avatar}`}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className="enrolledCourses">
          <h3 className="studentDetails-title">Enrolled Courses</h3>
          {
            courses.length == 0 && (
              <p className="notEnrolled">This student not enrolled courses yet</p>
            )
          }
          <div className="courseCards girdRepeat">
            {
              courses.map( course => {
                return (
              <CourseCard
                key={course._id}
                id={course._id}
                image={course.image}
                title={course.title}
                description={course.description}
                level={course.level}
                price={course.price}
              />
            );
              })
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails