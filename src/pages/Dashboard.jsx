import "./Dashboard.css";

export default function Dashboard() {
  return (
    <>

      {/* Cards */}
      <section className="cards">

        <div className="card blue">
          <h2>120</h2>
          <p>Total Students</p>
        </div>

        <div className="card green">
          <h2>15</h2>
          <p>Total Lecturers</p>
        </div>

        <div className="card orange">
          <h2>8</h2>
          <p>Total Courses</p>
        </div>

        <div className="card purple">
          <h2>12</h2>
          <p>Assignments</p>
        </div>

      </section>


      {/* Recent Activities */}

      <div className="activity">

        <h2>
          Recent Activities
        </h2>

        <table>

          <thead>
            <tr>
              <th>Activity</th>
              <th>User</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Assignment Submitted</td>
              <td>Student</td>
              <td className="success">
                Completed
              </td>
              <td>Today</td>
            </tr>

            <tr>
              <td>Peer Review Done</td>
              <td>Lecturer</td>
              <td className="success">
                Completed
              </td>
              <td>Yesterday</td>
            </tr>

            <tr>
              <td>New Course Added</td>
              <td>Admin</td>
              <td className="pending">
                Pending
              </td>
              <td>10 July</td>
            </tr>

          </tbody>

        </table>

      </div>

    </>
  );
}