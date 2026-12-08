
const Application = require('../models/Application');
const Job = require('../models/Job');
const path = require('path');
const fs = require('fs');

// Submit a job application
const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const candidateId = req.user.id;

    if (!jobId) {
      return res.status(400).json({
        message: 'Job ID is required'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: 'Please upload your resume'
      });
    }

    const job = await Job.findById(jobId);

    if (!job || job.status !== 'Active') {
      return res.status(404).json({
        message: 'Job not found or no longer active'
      });
    }

    const existingApplication = await Application.findOne({
      candidate: candidateId,
      job: jobId
    });

    if (existingApplication) {
      return res.status(409).json({
        message: 'You have already applied for this job'
      });
    }

    const application = await Application.create({
      candidate: candidateId,
      job: jobId,
      coverLetter,
      resume: req.file.filename
    });

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'You have already applied for this job'
      });
    }

    res.status(500).json({
      message: 'Unable to submit application',
      error: error.message
    });
  }
};

// Get applications submitted by logged-in candidate
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id
    })
      .populate('job')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch applications',
      error: error.message
    });
  }
};

// ADMIN: Get all candidate applications
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('candidate', 'fullName email phone')
      .populate('job', 'title company location')
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch all applications',
      error: error.message
    });
  }
};

// ADMIN: Update application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const allowedStatuses = [
      'Pending',
      'Shortlisted',
      'Rejected',
      'Selected'
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid application status'
      });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('candidate', 'fullName email phone')
      .populate('job', 'title company location');

    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    res.status(200).json({
      message: 'Application status updated successfully',
      application
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to update application status',
      error: error.message
    });
  }
};
// ADMIN: Download candidate resume
const downloadResume = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    if (!application.resume) {
      return res.status(404).json({
        message: 'Resume not available'
      });
    }

    const resumePath = path.join(
      __dirname,
      '../uploads/resumes',
      path.basename(application.resume)
    );

    if (!fs.existsSync(resumePath)) {
      return res.status(404).json({
        message: 'Resume file not found'
      });
    }

    res.download(resumePath, path.basename(application.resume));

  } catch (error) {
    res.status(500).json({
      message: 'Unable to download resume',
      error: error.message
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
  downloadResume
};