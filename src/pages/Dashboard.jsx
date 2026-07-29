import "./Dashboard.css";

export default function Dashboard() {

  return (

    <div className="Dashboard">

      <aside className="sidebar">

        <h2>CPMS</h2>

        <ul>
          <li>Dashboard</li>
          <li>Students</li>
          <li>Lecturers</li>
          <li>Courses</li>
          <li>Assignments</li>
          <li>Peer Reviews</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>

      </aside>

      <main className="content">

        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h2>120</h2>
            <p>Total Students</p>
          </div>

          <div className="card">
            <h2>15</h2>
            <p>Total Lecturers</p>
          </div>

          <div className="card">
            <h2>8</h2>
            <p>Courses</p>
          </div>

          <div className="card">
            <h2>12</h2>
            <p>Assignments</p>
          </div>

        </div>

        <div className="table">

          <h2>Recent Activities</h2>

          <table>

            <thead>
              <tr>
                <th>Activity</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>React Project Created</td>
                <td>2 Hours Ago</td>
              </tr>

              <tr>
                <td>Database Assignment</td>
                <td>Today</td>
              </tr>

              <tr>
                <td>Peer Review Submitted</td>
                <td>Yesterday</td>
              </tr>

            </tbody>

          </table>

        </div>

      </main>

    </div>

  );

}
