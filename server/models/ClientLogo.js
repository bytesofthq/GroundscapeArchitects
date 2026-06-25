/**
 * Client Logo Model
 */

import mongoose from 'mongoose';

const clientLogoSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  logo: {
    url: { type: String, default: '' },
    public_id: { type: String, default: '' },
  },
  website: { type: String, default: '' },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const ClientLogo = mongoose.model('ClientLogo', clientLogoSchema);
export default ClientLogo;
