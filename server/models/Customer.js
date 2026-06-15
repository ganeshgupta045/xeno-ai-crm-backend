const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, index: true, lowercase: true },
  phone: { type: String },
  city: { type: String },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  totalSpent: { type: Number, default: 0 },
  lastOrderDate: { type: Date },
  orderCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);
