
import { useEffect, useState } from 'react';

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        'http://localhost:5000/api/applications/admin/all',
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
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(
        `http://localhost:5000/api/applications/admin/${applicationId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update status');
      }

      setApplications(previous =>
        previous.map(application =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );

      alert('Application status updated successfully');
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <p>Loading applications...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <h1>Candidate Applications</h1>
        <p>View and manage all submitted job applications.</p>

        <p>Total Applications: {applications.length}</p>

        {applications.length === 0 ? (
          <p>No applications received yet.</p>
        ) : (
          <div className="jobs-container">
            {applications.map(application => (
              <div className="job-card" key={application._id}>
                <h2>
                  {application.candidate?.fullName || 'Candidate'}
                </h2>

                <p>
                  <strong>Email:</strong>{' '}
                  {application.candidate?.email || 'Not available'}
                </p>

                <p>
                  <strong>Phone:</strong>{' '}
                  {application.candidate?.phone || 'Not available'}
                </p>

                <p>
                  <strong>Applied For:</strong>{' '}
                  {application.job?.title || 'Job unavailable'}
                </p>

                <p>
                  <strong>Company:</strong>{' '}
                  {application.job?.company || 'Not available'}
                </p>

                <p>
                  <strong>Applied On:</strong>{' '}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <strong>Cover Letter:</strong>{' '}
                  {application.coverLetter || 'Not provided'}
                </p>

                <div className="form-group">
                <p>
                    <strong>Resume:</strong>{' '}
                    {application.resume || 'Not available'}
                </p>

                {application.resume && (
                <button
                    className="apply-button"
                    onClick={async () => {
                    try {
                        const token = localStorage.getItem('token');

                        const response = await fetch(
                            `http://localhost:5000/api/applications/admin/${application._id}/resume`,
                        {
                            headers: {
                            Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    if (!response.ok) {
                        throw new Error('Unable to download resume');
                    }

                    const blob = await response.blob();
                    const url = window.URL.createObjectURL(blob);

                    const link = document.createElement('a');
                    link.href = url;
                    link.download = application.resume;
                    document.body.appendChild(link);
                    link.click();
                    link.remove();

                    window.URL.revokeObjectURL(url);
                    } catch (error) {
                        alert(error.message);
                    }   
                }}>
                    Download Resume
                </button>
            )}
            </div>

                <div className="form-group">
                  <label>Application Status</label>

                  <select className="status"
                    value={application.status || 'Pending'}
                    onChange={event =>
                      updateStatus(application._id, event.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default AdminApplications;
