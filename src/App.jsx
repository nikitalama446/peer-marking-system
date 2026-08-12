import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login/Login";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";

function Students() {
  return <h2>Students Page</h2>;
}

function Lecturers() {
  return <h2>Lecturers Page</h2>;
}

function Courses() {
  return <h2>Courses Page</h2>;
}

function Assignments() {
  return <h2>Assignments Page</h2>;
}

function PeerReviews() {
  return <h2>Peer Reviews Page</h2>;
}

function Reports() {
  return <h2>Reports Page</h2>;
}

function Settings() {
  return <h2>Settings Page</h2>;
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboard Layout */}
        <Route element={<Layout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/students" element={<Students />} />

          <Route path="/lecturers" element={<Lecturers />} />

          <Route path="/courses" element={<Courses />} />

          <Route path="/assignments" element={<Assignments />} />

          <Route path="/peer-reviews" element={<PeerReviews />} />

          <Route path="/reports" element={<Reports />} />

          <Route path="/settings" element={<Settings />} />

        </Route>

        {/* Unknown URL → Dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;