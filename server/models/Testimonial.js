/**
 * Testimonial Model
 */

import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  photo: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  company: {
    type: String,
    default: '',
  },
  designation: {
    type: String,
    default: '',
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  review: {
    type: String,
    required: [true, 'Review is required'],
  },
  videoReview: {
    type: String,
    default: '',
  },
  isFeatured: {
    type: Boolean,
    default: false,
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

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
export default Testimonial;
