const express = require('express');
const router = express.Router();
const { sendMessage } = require('../controllers/sendController');

// Accepts POST /send with payload { customerId, campaignId, recipient, channel, message }
router.post('/', sendMessage);

module.exports = router;
