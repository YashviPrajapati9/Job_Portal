
import { useState } from 'react';
import { apiUrl } from '../api';
import { useNavigate } from 'react-router-dom';


function ApplicationForm({ jobId }) {
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');

    const token = localStorage.getItem('token');

    if (!token) {
      setError('Please login before applying.');
      return;
    }

    if (!resume) {
      setError('Please select your PDF resume.');
      return;
    }

    const formData = new FormData();
    formData.append('jobId', jobId);
    formData.append('coverLetter', coverLetter);
    formData.append('resume', resume);

    try {
      setLoading(true);

      const response = await fetch(
        apiUrl('/api/applications/apply'),
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Application submission failed');
      }

      setMessage('Your application has been submitted successfully!');
      setCoverLetter('');
      setResume(null);
      e.target.reset();
      navigate("/my-applications");
      

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
   {(JSON.parse(localStorage.getItem('user'))?.role && JSON.parse(localStorage.getItem('user'))?.role != "ADMIN" )  ? 
    <div className="application-form">
      <h2>Apply for this Job</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Cover Letter</label>
          <textarea
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Write why you are interested in this position..."
            rows="5"
          />
        </div>

        <div className="form-group">
          <label>Upload Resume (PDF only, maximum 5 MB)</label>
          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setResume(e.target.files[0] || null)}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        <button
          type="submit"
          className="apply-button"
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
:<></>}
     </>
  );
}

export default ApplicationForm;
