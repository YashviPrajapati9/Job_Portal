
const Job = require('../models/Job');

// Create a new job
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      category,
      description,
      requirements,
      skills,
      salary,
      experience,
      applicationDeadline
    } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      jobType,
      category,
      description,
      requirements,
      skills,
      salary,
      experience,
      applicationDeadline
    });

    res.status(201).json({
      message: 'Job created successfully',
      job
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to create job',
      error: error.message
    });
  }
};

// Get all jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch jobs',
      error: error.message
    });
  }
};

// Get single job by ID
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found'
      });
    }

    res.status(200).json({ job });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch job',
      error: error.message
    });
  }
};

// Update job
const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!job) {
      return res.status(404).json({
        message: 'Job not found'
      });
    }

    res.status(200).json({
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to update job',
      error: error.message
    });
  }
};

// Delete job
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found'
      });
    }

    res.status(200).json({
      message: 'Job deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete job',
      error: error.message
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
};