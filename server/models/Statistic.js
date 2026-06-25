/**
 * Statistic Model — Counter stats for homepage
 */

import mongoose from 'mongoose';

const statisticSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  suffix: { type: String, default: '+' },
  icon: { type: String, default: '' },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Statistic = mongoose.model('Statistic', statisticSchema);
export default Statistic;
