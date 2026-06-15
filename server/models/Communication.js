const mongoose = require('mongoose');

const CommunicationSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
  status: { type: String, enum: ['sent','delivered','failed','opened','clicked','read'], default: 'sent' },
  deliveredAt: { type: Date },
  openedAt: { type: Date },
  clickedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Communication', CommunicationSchema);
