
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} = require('../controllers/jobController');

// Public route: Get all jobs
router.get('/', getAllJobs);

// Public route: Get one job
router.get('/:id', getJobById);

// Protected route: Create job
router.post('/', authMiddleware, createJob);

// Protected route: Update job
router.put('/:id', authMiddleware, updateJob);

// Protected route: Delete job
router.delete('/:id', authMiddleware, deleteJob);

module.exports = router;