
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },

    coverLetter: {
      type: String,
      trim: true,
      default: ''
    },

    resume: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ['Pending', 'Shortlisted', 'Rejected', 'Selected'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate applications for the same job
applicationSchema.index(
  { candidate: 1, job: 1 },
  { unique: true }
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
