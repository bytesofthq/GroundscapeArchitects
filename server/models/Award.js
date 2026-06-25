/**
 * Award Model
 */

import mongoose from 'mongoose';

const awardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Award name is required'],
    trim: true,
  },
  organization: {
    type: String,
    default: '',
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
  },
  certificateImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  description: {
    type: String,
    default: '',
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

const Award = mongoose.model('Award', awardSchema);
export default Award;
