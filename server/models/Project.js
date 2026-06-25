/**
 * Project Model
 * 
 * Comprehensive project schema with full CMS fields including
 * gallery, floor plans, 3D renders, before/after, SEO, and more.
 */

import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProjectCategory',
    required: [true, 'Category is required'],
  },
  location: {
    type: String,
    default: '',
  },
  client: {
    type: String,
    default: '',
  },
  area: {
    type: String,
    default: '',
  },
  completionDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['completed', 'ongoing', 'upcoming'],
    default: 'completed',
  },
  architect: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  overview: {
    type: String,
    default: '',
  },
  challenge: {
    type: String,
    default: '',
  },
  solution: {
    type: String,
    default: '',
  },
  // Images
  coverImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  thumbnail: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  gallery: [{
    url: { type: String },
    public_id: { type: String },
    alt: { type: String, default: '' },
    caption: { type: String, default: '' },
  }],
  beforeAfterImages: [{
    before: {
      url: { type: String },
      public_id: { type: String },
    },
    after: {
      url: { type: String },
      public_id: { type: String },
    },
    caption: { type: String, default: '' },
  }],
  floorPlans: [{
    url: { type: String },
    public_id: { type: String },
    label: { type: String, default: '' },
  }],
  renderImages: [{
    url: { type: String },
    public_id: { type: String },
    alt: { type: String, default: '' },
  }],
  // Media
  youtubeVideo: {
    type: String,
    default: '',
  },
  googleMapsLocation: {
    type: String,
    default: '',
  },
  // SEO
  seoMeta: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
    ogImage: {
      url: { type: String, default: '' },
      public_id: { type: String, default: '' },
    },
  },
  // Relations
  relatedProjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
  }],
  // Flags
  isFeatured: {
    type: Boolean,
    default: false,
  },
  publishStatus: {
    type: String,
    enum: ['published', 'draft'],
    default: 'draft',
  },
  order: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Index for search and filtering
projectSchema.index({ title: 'text', description: 'text', location: 'text', client: 'text' });
projectSchema.index({ slug: 1 });
projectSchema.index({ category: 1, publishStatus: 1 });
projectSchema.index({ isFeatured: 1, publishStatus: 1 });

const Project = mongoose.model('Project', projectSchema);
export default Project;
