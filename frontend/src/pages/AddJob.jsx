
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiUrl } from '../api';

function AddJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    company: 'Potenz Technologies',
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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const token = localStorage.getItem('token');

    if (!token) {
      setError('Please log in as an administrator.');
      return;
    }

    const jobData = {
      ...formData,
      requirements: formData.requirements
        .split('\n')
        .map(item => item.trim())
        .filter(Boolean),
      skills: formData.skills
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
    };

    try {
      setLoading(true);

      const response = await fetch(apiUrl('/api/jobs'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(jobData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create job');
      }

      setMessage('Job published successfully!');

      setTimeout(() => {
        navigate('/admin/jobs');
      }, 1200);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="jobs-page">
      <div className="dashboard-container">
        <Link to="/admin/jobs">← Back to Manage Jobs</Link>

        <h1>Add New Job</h1>
        <p>Enter the details below to publish a new vacancy.</p>

        <form onSubmit={handleSubmit} className="application-form">

          <div className="form-group">
            <label>Job Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Android Developer Intern"
              required
            />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Ahmedabad"
              required
            />
          </div>

          <div className="form-group">
            <label>Job Type</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Android Development"
              required
            />
          </div>

          <div className="form-group">
            <label>Job Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="form-group">
            <label>Requirements (one per line)</label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows="4"
              placeholder={'Basic Java knowledge\nAndroid Studio knowledge'}
            />
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Java, Kotlin, Android Studio"
            />
          </div>

          <div className="form-group">
            <label>Salary</label>
            <input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="e.g. ₹8,000 per month"
            />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="e.g. Fresher"
            />
          </div>

          <div className="form-group">
            <label>Application Deadline</label>
            <input
              type="date"
              name="applicationDeadline"
              value={formData.applicationDeadline}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Job Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message">{message}</p>}

          <button
            type="submit"
            className="apply-button"
            disabled={loading}
          >
            {loading ? 'Publishing...' : 'Publish Job'}
          </button>

        </form>
      </div>
    </main>
  );
}

export default AddJob;