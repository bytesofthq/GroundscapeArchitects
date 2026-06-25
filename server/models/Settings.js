/**
 * Settings Model (Singleton)
 * 
 * Stores all site-wide settings. Only one document should exist.
 */

import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  // General
  siteName: { type: String, default: 'Groundscape Architects' },
  tagline: { type: String, default: 'Crafting Spaces, Building Dreams' },
  logo: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  logoDark: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  favicon: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },

  // Colors
  primaryColor: { type: String, default: '#2C3E2D' },
  secondaryColor: { type: String, default: '#8B7E66' },
  accentColor: { type: String, default: '#A69578' },

  // Theme
  defaultTheme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'light',
  },

  // Contact Information
  contactInfo: {
    address: { type: String, default: '' },
    addressLine2: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    zipCode: { type: String, default: '' },
    country: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    alternatePhone: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    mapEmbed: { type: String, default: '' },
    mapLatitude: { type: String, default: '' },
    mapLongitude: { type: String, default: '' },
  },

  // Business Hours
  businessHours: [{
    day: { type: String },
    open: { type: String },
    close: { type: String },
    isClosed: { type: Boolean, default: false },
  }],

  // Social Media
  socialLinks: {
    facebook: { type: String, default: '' },
    instagram: { type: String, default: '' },
    twitter: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    youtube: { type: String, default: '' },
    pinterest: { type: String, default: '' },
    behance: { type: String, default: '' },
    dribbble: { type: String, default: '' },
  },

  // SEO
  seo: {
    defaultTitle: { type: String, default: 'Groundscape Architects | Architecture & Design' },
    defaultDescription: { type: String, default: 'Premier architecture firm specializing in innovative design solutions.' },
    keywords: { type: String, default: 'architecture, design, construction, interior design' },
    ogImage: {
      url: { type: String, default: '' },
      public_id: { type: String, default: '' },
    },
    googleVerification: { type: String, default: '' },
    bingVerification: { type: String, default: '' },
  },

  // Analytics & Tracking
  analytics: {
    googleAnalyticsId: { type: String, default: '' },
    googleTagManagerId: { type: String, default: '' },
    facebookPixelId: { type: String, default: '' },
  },

  // SMTP
  smtp: {
    host: { type: String, default: '' },
    port: { type: Number, default: 587 },
    user: { type: String, default: '' },
    pass: { type: String, default: '' },
    fromEmail: { type: String, default: '' },
    fromName: { type: String, default: '' },
  },

  // Footer
  footerText: { type: String, default: '© 2024 Groundscape Architects. All rights reserved.' },
  footerDescription: { type: String, default: '' },

  // Maintenance
  maintenanceMode: { type: Boolean, default: false },
  maintenanceMessage: { type: String, default: 'We are currently undergoing maintenance. Please check back soon.' },

  // reCAPTCHA
  recaptchaSiteKey: { type: String, default: '' },
  recaptchaSecretKey: { type: String, default: '' },
}, {
  timestamps: true,
});

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
