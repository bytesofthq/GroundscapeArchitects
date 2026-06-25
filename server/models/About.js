/**
 * About Page Model (Singleton)
 */

import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema({
  mission: { type: String, default: '' },
  vision: { type: String, default: '' },
  history: { type: String, default: '' },
  companyStory: { type: String, default: '' },
  founderMessage: { type: String, default: '' },
  founderName: { type: String, default: '' },
  founderDesignation: { type: String, default: '' },
  founderImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  timeline: [{
    year: { type: String },
    title: { type: String },
    description: { type: String },
    image: {
      url: { type: String, default: '' },
      public_id: { type: String, default: '' },
    },
  }],
  officeImages: [{
    url: { type: String },
    public_id: { type: String },
    caption: { type: String, default: '' },
  }],
  values: [{
    title: { type: String },
    description: { type: String },
    icon: { type: String, default: '' },
  }],
  achievements: [{
    number: { type: String },
    label: { type: String },
    icon: { type: String, default: '' },
  }],
  coverImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  seoMeta: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
  },
}, {
  timestamps: true,
});

const About = mongoose.model('About', aboutSchema);
export default About;
