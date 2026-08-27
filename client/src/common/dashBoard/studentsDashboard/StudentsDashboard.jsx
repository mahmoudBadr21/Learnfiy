import "./studentsDashboard.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "../../../hooks/useFetch";
import FullPageSpinner from "../../../utility/FullPageSpinner";

const StudentsDashboard = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const navigate = useNavigate()

  const { data, loading, error } = useFetch(`/dashboard/getStudents?search=${search}&sort=${sort}`,);
  if (loading) return <FullPageSpinner />;
  if (error) return <p className="load-error">Error in load</p>;

  const students = data?.students || [];

  return (
    <section className="students-dashboard">
      <div className="students-header">
        <h2>Students</h2>
        <p>Manage your students</p>
      </div>

      <div className="students-filters">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="newest">Newest</option>
          <option value="mostCourses">Most Courses</option>
        </select>
      </div>

      <div className="students-table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined Date</th>
              <th>Courses</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student._id}
                onClick={() => navigate(`studentDetails/${student._id}`)}
              >
                <td>
                  {student.firstName} {student.lastName}
                </td>

                <td>{student.email}</td>

                <td>{new Date(student.createdAt).toLocaleDateString()}</td>

                <td>{student.enrolledCoursesCount}</td>

                <td>
                  <span
                    className={`status ${
                      student.enrolledCoursesCount > 0 ? "active" : "inactive"
                    }`}
                  >
                    {student.enrolledCoursesCount > 0 ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default StudentsDashboard;
