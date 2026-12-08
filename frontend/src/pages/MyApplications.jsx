
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../api';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch(
          apiUrl('/api/applications/my-applications'),
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch applications');
        }

        setApplications(data.applications || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <main className="jobs-page">Loading applications...</main>;
  }

  if (error) {
    return (
      <main className="jobs-page">
        <p className="error-message">{error}</p>
      </main>
    );
  }

  return (
    <main className="jobs-page">
      <div className="dashboard-container">
        <h1>My Applications</h1>
        <p>Track the status of your job applications.</p>

        {applications.length === 0 ? (
          <div>
            <p>You haven't applied for any jobs yet.</p>
            <Link to="/jobs">Explore Jobs</Link>
          </div>
        ) : (
          <div className="jobs-container">
            {applications.map((application) => (
              <div className="job-card" key={application._id}>
                <h2>{application.job?.title || 'Job no longer available'}</h2>

                <p>
                  <strong>Company:</strong>{' '}
                  {application.job?.company || 'Not available'}
                </p>

                <p>
                  <strong>Location:</strong>{' '}
                  {application.job?.location || 'Not available'}
                </p>

                <p>
                  <strong>Applied on:</strong>{' '}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <strong>Application Status:</strong>{' '}
                  {application.status}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyApplications;
