/**
 * Menu Model — Navigation menus
 */

import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  label: { type: String, required: true },
  url: { type: String, required: true },
  target: { type: String, enum: ['_self', '_blank'], default: '_self' },
  icon: { type: String, default: '' },
  children: [{
    label: { type: String },
    url: { type: String },
    target: { type: String, enum: ['_self', '_blank'], default: '_self' },
    order: { type: Number, default: 0 },
  }],
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ['header', 'footer', 'sidebar'],
  },
  items: [menuItemSchema],
}, {
  timestamps: true,
});

const Menu = mongoose.model('Menu', menuSchema);
export default Menu;
