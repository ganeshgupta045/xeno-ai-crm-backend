const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCampaign, getCampaigns, getCampaignAnalytics } = require('../controllers/campaignController');

router.post('/', auth, createCampaign);
router.get('/', auth, getCampaigns);
router.get('/:id/analytics', auth, getCampaignAnalytics);

module.exports = router;
