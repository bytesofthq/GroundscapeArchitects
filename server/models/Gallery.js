/**
 * Gallery Model
 */

import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    default: '',
  },
  type: {
    type: String,
    enum: ['image', 'video'],
    default: 'image',
  },
  category: {
    type: String,
    default: 'general',
  },
  image: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  videoUrl: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  caption: {
    type: String,
    default: '',
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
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

gallerySchema.index({ category: 1, type: 1 });

const Gallery = mongoose.model('Gallery', gallerySchema);
export default Gallery;
