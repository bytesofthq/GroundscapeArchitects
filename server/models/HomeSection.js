/**
 * Home Section Model
 * 
 * Controls visibility and content of each home page section.
 */

import mongoose from 'mongoose';

const homeSectionSchema = new mongoose.Schema({
  sectionKey: {
    type: String,
    required: true,
    unique: true,
    enum: [
      'featured_projects', 'latest_projects', 'project_categories',
      'why_choose_us', 'statistics', 'services', 'working_process',
      'team', 'testimonials', 'awards', 'latest_blogs',
      'instagram_gallery', 'client_logos', 'cta',
    ],
  },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  description: { type: String, default: '' },
  isVisible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  settings: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
}, {
  timestamps: true,
});

const HomeSection = mongoose.model('HomeSection', homeSectionSchema);
export default HomeSection;
