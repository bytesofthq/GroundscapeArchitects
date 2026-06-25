/**
 * Project Category Model
 */

import mongoose from 'mongoose';

const projectCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  description: {
    type: String,
    default: '',
  },
  image: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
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

const ProjectCategory = mongoose.model('ProjectCategory', projectCategorySchema);
export default ProjectCategory;
