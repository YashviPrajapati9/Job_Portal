
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    company: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      required: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    requirements: {
      type: [String],
      default: []
    },

    skills: {
      type: [String],
      default: []
    },

    salary: {
      type: String,
      default: 'Not disclosed'
    },

    experience: {
      type: String,
      default: 'Fresher'
    },

    applicationDeadline: {
      type: Date
    },

    status: {
      type: String,
      enum: ['Active', 'Closed'],
      default: 'Active'
    }
  },
  {
    timestamps: true
  }
);

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;