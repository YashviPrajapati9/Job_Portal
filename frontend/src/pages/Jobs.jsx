
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../api';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(apiUrl('/api/jobs'));
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch jobs');
        }

        setJobs(data.jobs);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <main className="jobs-page jobs-list-page">
      <section className="jobs-header">
        <h1>Explore Opportunities</h1>
        <p>Find the right opportunity to build your career with us.</p>
      </section>

      <section className="jobs-container">

        {loading && <p>Loading available jobs...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && jobs.length === 0 && (
          <p>No jobs are currently available.</p>
        )}

        {!loading && !error && jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h2>{job.title}</h2>

            <p><strong>Company:</strong> {job.company}</p>
            <p><strong>Category:</strong> {job.category}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Job Type:</strong> {job.jobType}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <p><strong>Experience:</strong> {job.experience}</p>

            <p>{job.description}</p>

            <Link
              to={`/jobs/${job._id}`}
              className="apply-button"
            >
              View Details
            </Link>
          </div>
        ))}

      </section>
    </main>
  );
}

export default Jobs;