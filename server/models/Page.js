/**
 * Page Model — Dynamic pages (Privacy Policy, Terms, etc.)
 */

import mongoose from 'mongoose';

const pageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Page title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  content: {
    type: String,
    default: '',
  },
  bannerImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  seoMeta: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
  },
  isPublished: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Page = mongoose.model('Page', pageSchema);
export default Page;
