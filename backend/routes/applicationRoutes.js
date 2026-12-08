
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const upload = require('../middleware/uploadMiddleware');

const {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
  downloadResume
} = require('../controllers/applicationController');


// CANDIDATE: Submit job application
router.post(
  '/apply',
  authMiddleware,
  upload.single('resume'),
  applyForJob
);


// CANDIDATE: Get own applications
router.get(
  '/my-applications',
  authMiddleware,
  getMyApplications
);


// ADMIN: Get all applications
router.get(
  '/admin/all',
  authMiddleware,
  adminMiddleware,
  getAllApplications
);


// ADMIN: Update application status
router.put(
  '/admin/:id/status',
  authMiddleware,
  adminMiddleware,
  updateApplicationStatus
);


// ADMIN: Download candidate resume
router.get(
  '/admin/:id/resume',
  authMiddleware,
  adminMiddleware,
  downloadResume
);

module.exports = router;
