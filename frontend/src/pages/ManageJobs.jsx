
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../api';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const response = await fetch(apiUrl('/api/jobs'));
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch jobs');
      }

      setJobs(data.jobs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete job
  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this job?'
    );

    if (!confirmDelete) return;

    try {
      setError('');

      const token = localStorage.getItem('token');

      const response = await fetch(
        apiUrl(`/api/jobs/${jobId}`),
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete job');
      }

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job._id !== jobId)
      );

      alert('Job deleted successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <main className="jobs-page">
      <div className="dashboard-container">

        <h1>Manage Jobs</h1>
        <p>View and manage all job vacancies.</p>

        <Link to="/admin/add-job" className="apply-button">
          + Add New Job
        </Link>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          <div className="manage-jobs-container">

            {jobs.map((job) => (
              <div className="manage-job-card" key={job._id}>

                <h2>{job.title}</h2>

                <p>
                  <strong>Company:</strong> {job.company}
                </p>

                <p>
                  <strong>Location:</strong> {job.location}
                </p>

                <p>
                  <strong>Job Type:</strong> {job.jobType}
                </p>

                <p>
                  <strong>Status:</strong> {job.status}
                </p>

                <p>
                  <strong>Category:</strong> {job.category}
                </p>

                {/* Edit and Delete Buttons */}
                <div className="job-actions">

                  <Link
                    to={`/admin/edit-job/${job._id}`}
                    className="apply-button"
                  >
                    Edit Job
                  </Link>

                  <button
                    type="button"
                    className="apply-button"
                    onClick={() => handleDelete(job._id)}
                  >
                    Delete Job
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}

export default ManageJobs;