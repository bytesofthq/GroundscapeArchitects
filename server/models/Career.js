/**
 * Career / Job Position Model
 */

import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  department: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    enum: ['full-time', 'part-time', 'contract', 'internship'],
    default: 'full-time',
  },
  location: {
    type: String,
    default: '',
  },
  experience: {
    type: String,
    default: '',
  },
  salary: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
  },
  requirements: [{
    type: String,
  }],
  responsibilities: [{
    type: String,
  }],
  benefits: [{
    type: String,
  }],
  deadline: {
    type: Date,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  applications: [{
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    coverLetter: { type: String, default: '' },
    resume: {
      url: { type: String },
      public_id: { type: String },
    },
    appliedAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
      default: 'pending',
    },
  }],
}, {
  timestamps: true,
});

const Career = mongoose.model('Career', careerSchema);
export default Career;
