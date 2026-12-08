
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiUrl } from '../api';

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'Internship',
    category: '',
    description: '',
    requirements: '',
    skills: '',
    salary: '',
    experience: '',
    applicationDeadline: '',
    status: 'Active'
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Fetch existing job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(
          apiUrl(`/api/jobs/${id}`)
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch job');
        }

        const job = data.job;

        setFormData({
          title: job.title || '',
          company: job.company || '',
          location: job.location || '',
          jobType: job.jobType || 'Internship',
          category: job.category || '',
          description: job.description || '',
          requirements: (job.requirements || []).join('\n'),
          skills: (job.skills || []).join(', '),
          salary: job.salary || '',
          experience: job.experience || '',
          applicationDeadline: job.applicationDeadline
            ? new Date(job.applicationDeadline)
                .toISOString()
                .split('T')[0]
            : '',
          status: job.status || 'Active'
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Update job
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setSaving(true);

      const token = localStorage.getItem('token');

      const jobData = {
        ...formData,
        requirements: formData.requirements
          .split('\n')
          .map(item => item.trim())
          .filter(Boolean),
        skills: formData.skills
          .split(',')
          .map(item => item.trim())
          .filter(Boolean),
        applicationDeadline: formData.applicationDeadline || null
      };

      const response = await fetch(
        apiUrl(`/api/jobs/${id}`),
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(jobData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update job');
      }

      alert('Job updated successfully!');
      navigate('/admin/jobs');

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <main className="jobs-page">Loading job details...</main>;
  }

  return (
    <main className="jobs-page">
      <div className="dashboard-container">

        <Link to="/admin/jobs">← Back to Manage Jobs</Link>

        <h1>Edit Job</h1>
        <p>Update the vacancy details below.</p>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="application-form">

          <div className="form-group">
            <label>Job Title</label>
            <input name="title" value={formData.title}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input name="company" value={formData.company}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input name="location" value={formData.location}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Job Type</label>
            <select name="jobType" value={formData.jobType}
              onChange={handleChange}>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <input name="category" value={formData.category}
              onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Job Description</label>
            <textarea name="description" value={formData.description}
              onChange={handleChange} rows="5" required />
          </div>

          <div className="form-group">
            <label>Requirements (one per line)</label>
            <textarea name="requirements"
              value={formData.requirements}
              onChange={handleChange} rows="4" />
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input name="skills" value={formData.skills}
              onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Salary</label>
            <input name="salary" value={formData.salary}
              onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <input name="experience" value={formData.experience}
              onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Application Deadline</label>
            <input type="date" name="applicationDeadline"
              value={formData.applicationDeadline}
              onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Job Status</label>
            <select name="status" value={formData.status}
              onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <button type="submit" className="apply-button"
            disabled={saving}>
            {saving ? 'Updating...' : 'Update Job'}
          </button>

        </form>
      </div>
    </main>
  );
}

export default EditJob;