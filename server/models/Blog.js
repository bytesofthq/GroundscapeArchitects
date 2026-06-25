/**
 * Blog Model
 * 
 * Complete blog system with rich content, categories, tags,
 * SEO meta, author relation, and comment management.
 */

import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Blog title is required'],
    trim: true,
    maxlength: [300, 'Title cannot exceed 300 characters'],
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BlogCategory',
  },
  tags: [{
    type: String,
    trim: true,
  }],
  featuredImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  content: {
    type: String,
    required: [true, 'Blog content is required'],
  },
  excerpt: {
    type: String,
    default: '',
    maxlength: [500, 'Excerpt cannot exceed 500 characters'],
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  readingTime: {
    type: Number,
    default: 1,
  },
  seoMeta: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
    ogImage: {
      url: { type: String, default: '' },
      public_id: { type: String, default: '' },
    },
  },
  commentsEnabled: {
    type: Boolean,
    default: true,
  },
  publishedDate: {
    type: Date,
    default: Date.now,
  },
  relatedBlogs: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Blog',
  }],
  status: {
    type: String,
    enum: ['published', 'draft'],
    default: 'draft',
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

blogSchema.index({ title: 'text', content: 'text', tags: 'text' });
blogSchema.index({ slug: 1 });
blogSchema.index({ category: 1, status: 1 });

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;
