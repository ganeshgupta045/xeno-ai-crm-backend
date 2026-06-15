const Campaign = require('../models/Campaign');
const Customer = require('../models/Customer');
const Communication = require('../models/Communication');

// Create campaign
exports.createCampaign = async (req, res) => {
  try {
    const { name, message, channel, audience } = req.body;
    // audience is an array of customerIds (frontend will resolve segment to ids)
    const campaign = new Campaign({ name, message, channel, audienceSize: audience ? audience.length : 0, createdBy: req.user.id });
    await campaign.save();

    // Create communication entries for each audience member
    if (audience && audience.length) {
      const comms = audience.map((customerId) => ({ customerId, campaignId: campaign._id, status: 'sent' }));
      await Communication.insertMany(comms);
    }

    res.status(201).json(campaign);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.json(campaigns);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Analytics for a campaign
exports.getCampaignAnalytics = async (req, res) => {
  try {
    const { id } = req.params;
    const agg = await Communication.aggregate([
      { $match: { campaignId: require('mongoose').Types.ObjectId(id) } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const result = agg.reduce((acc, cur) => ({ ...acc, [cur._id]: cur.count }), {});
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
