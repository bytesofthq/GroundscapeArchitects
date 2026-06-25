/**
 * Service Model
 * 
 * Architecture services with benefits, process steps, and FAQs.
 */

import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Service title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  icon: {
    type: String,
    default: '',
  },
  image: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  shortDescription: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  benefits: [{
    title: { type: String },
    description: { type: String },
    icon: { type: String, default: '' },
  }],
  process: [{
    step: { type: Number },
    title: { type: String },
    description: { type: String },
    icon: { type: String, default: '' },
  }],
  faqs: [{
    question: { type: String },
    answer: { type: String },
  }],
  seoMeta: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
  },
  order: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

serviceSchema.index({ slug: 1 });

const Service = mongoose.model('Service', serviceSchema);
export default Service;
