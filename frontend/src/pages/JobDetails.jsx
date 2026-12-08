import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import { apiUrl } from '../api';

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(
          apiUrl(`/api/jobs/${id}`)
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch job details');
        }

        setJob(data.job);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  if (loading) {
    return <main className="jobs-page">Loading job details...</main>;
  }

  if (error) {
    return <main className="jobs-page">
      <p className="error-message">{error}</p>
      <Link to="/jobs">Back to Jobs</Link>
    </main>;
  }

  if (!job) {
    return <main className="jobs-page">Job not found.</main>;
  }

  return (
    <main className="jobs-page">
      <div className="job-container">

        <Link to="/jobs">← Back to Jobs</Link>

        <h1>{job.title}</h1>

        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Job Type:</strong> {job.jobType}</p>
        <p><strong>Category:</strong> {job.category}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Experience:</strong> {job.experience}</p>

        <h2>Job Description</h2>
        <p>{job.description}</p>

        <h2>Required Skills</h2>
        <ul>
          {job.skills?.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>

        <h2>Requirements</h2>
        <ul>
          {job.requirements?.map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </ul>

        <h2>Application Deadline</h2>
        <p>
          {job.applicationDeadline
            ? new Date(job.applicationDeadline).toLocaleDateString()
            : 'Not specified'}
        </p>

        <p><strong>Status:</strong> {job.status}</p>

        {job.status === 'Active' ? (
          <ApplicationForm jobId={job._id} />
        ) : (
          <p>This job is currently closed.</p>
        )}

      </div>
    </main>
  );
}

export default JobDetails;
