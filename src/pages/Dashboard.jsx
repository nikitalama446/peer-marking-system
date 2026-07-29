import "./Dashboard.css";

export default function Dashboard() {

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
  <div className="logo">PMS</div>
  <h2>PMS</h2>
</div>


        <ul className="menu">

          <li className="active">
            <span>🏠</span> Dashboard
          </li>

          <li>
            <span>👨‍🎓</span> Students
          </li>

          <li>
            <span>👨‍🏫</span> Lecturers
          </li>

          <li>
            <span>📚</span> Courses
          </li>

          <li>
            <span>📝</span> Assignments
          </li>

          <li>
            <span>⭐</span> Peer Reviews
          </li>

          <li>
            <span>📊</span> Reports
          </li>

          <li>
            <span>⚙</span> Settings
          </li>

        </ul>


      </aside>



      {/* Main Content */}

      <main className="main">


        <header className="topbar">

          <h1>Dashboard</h1>

          <div className="profile">
            Admin
          </div>

        </header>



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




        {/* Table */}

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


      </main>


    </div>
  );
}