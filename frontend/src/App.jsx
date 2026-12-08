
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import JobDetails from './pages/JobDetails';
import MyApplications from './pages/MyApplications';
import AdminRoute from './components/AdminRoute';
import AdminDashboard from './pages/AdminDashboard';
import ManageJobs from './pages/ManageJobs';
import AddJob from './pages/AddJob';
import EditJob from './pages/EditJob';
import AdminApplications from './pages/AdminApplications';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="/my-applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>}/>
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>}/>
        <Route path="/admin/jobs" element={<AdminRoute><ManageJobs /></AdminRoute>}/>
        <Route path="/admin/add-job" element={<AdminRoute><AddJob /></AdminRoute>}/>
        <Route path="/admin/edit-job/:id" element={<AdminRoute><EditJob /></AdminRoute>}/>
        <Route path="/admin/applications" element={<AdminRoute><AdminApplications /></AdminRoute>}/>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
