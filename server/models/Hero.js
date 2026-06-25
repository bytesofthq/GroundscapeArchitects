/**
 * Hero Section Model
 */

import mongoose from 'mongoose';

const heroSchema = new mongoose.Schema({
  page: {
    type: String,
    default: 'home',
    index: true,
  },
  backgroundImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  backgroundVideo: {
    type: String,
    default: '',
  },
  heading: {
    type: String,
    default: 'Crafting Architectural Excellence',
  },
  subHeading: {
    type: String,
    default: 'Where Vision Meets Structure',
  },
  ctaButton: {
    text: { type: String, default: 'View Projects' },
    link: { type: String, default: '/projects' },
  },
  secondaryButton: {
    text: { type: String, default: 'Contact Us' },
    link: { type: String, default: '/contact' },
  },
  overlayOpacity: {
    type: Number,
    default: 0.5,
    min: 0,
    max: 1,
  },
  textAlignment: {
    type: String,
    enum: ['left', 'center', 'right'],
    default: 'center',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Hero = mongoose.model('Hero', heroSchema);
export default Hero;
