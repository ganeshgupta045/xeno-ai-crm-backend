const mongoose = require('mongoose');

const CampaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  audienceSize: { type: Number, default: 0 },
  message: { type: String },
  channel: { type: String, enum: ['email','sms','whatsapp','rcs'], default: 'email' },
  status: { type: String, enum: ['draft','scheduled','running','completed'], default: 'draft' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Campaign', CampaignSchema);
