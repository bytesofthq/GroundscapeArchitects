/**
 * CTA Section Model
 */

import mongoose from 'mongoose';

const ctaSchema = new mongoose.Schema({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  description: { type: String, default: '' },
  buttonText: { type: String, default: '' },
  buttonLink: { type: String, default: '' },
  secondaryButtonText: { type: String, default: '' },
  secondaryButtonLink: { type: String, default: '' },
  backgroundImage: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  overlayOpacity: { type: Number, default: 0.6 },
  isActive: { type: Boolean, default: true },
  page: { type: String, default: 'home' },
}, { timestamps: true });

const CTA = mongoose.model('CTA', ctaSchema);
export default CTA;
