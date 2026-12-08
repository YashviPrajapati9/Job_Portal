
import { Link } from 'react-router-dom';

function AdminDashboard() {
  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <h1>Admin Dashboard</h1>
        <p>Welcome to the Potenz Technologies Admin Panel.</p>

        <div className="jobs-dashboard-cards">

          <div className="job-card">
            <h2>Manage Jobs</h2>
            <p>Create and manage job vacancies.</p>
            <Link to="/admin/jobs" className="apply-button">
              Manage Jobs
            </Link>
            <Link to="/admin/add-job" className="apply-button">
              Add New Job
            </Link>
          </div>

          <div className="job-card">
            <h2>Applications</h2>
            <p>View candidate applications and update their status.</p>
            <Link to="/admin/applications" className="apply-button">
              View Applications
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}

export default AdminDashboard;
