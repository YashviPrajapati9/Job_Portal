
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const handleLogout = () => {
    // Remove saved login information
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Redirect to login page
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h2 className="logo">POTENZ TECHNOLOGIES</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>

        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            
            <button type="button" className="logout-link" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-button">
              Register
            </Link>
          </>
        )}
        {localStorage.getItem('token') &&
          JSON.parse(localStorage.getItem('user') || 'null')?.role === 'admin' && (
            <Link to="/admin">Admin Dashboard</Link>
        )}
        {localStorage.getItem('token') && JSON.parse(localStorage.getItem('user')).role != 'admin' && 
        <Link to="/my-applications">My Applications</Link>
        }
      </div>
    </nav>
  );
}

export default Navbar;