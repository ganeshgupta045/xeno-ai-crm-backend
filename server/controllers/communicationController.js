const Communication = require('../models/Communication');

// Endpoint to receive delivery receipts from channel-service
exports.receiveReceipt = async (req, res) => {
  try {
    const { customerId, campaignId, status } = req.body;
    // Find the communication record and update status timestamps
    const comm = await Communication.findOne({ customerId, campaignId }).sort({ createdAt: -1 });
    if (!comm) return res.status(404).json({ message: 'Communication not found' });

    comm.status = status;
    if (status === 'delivered') comm.deliveredAt = new Date();
    if (status === 'opened') comm.openedAt = new Date();
    if (status === 'clicked') comm.clickedAt = new Date();
    await comm.save();

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Simple analytics counts across communications
exports.analytics = async (req, res) => {
  try {
    const agg = await Communication.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const result = agg.reduce((acc, cur) => ({ ...acc, [cur._id]: cur.count }), {});
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
