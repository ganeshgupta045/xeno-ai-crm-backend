const express = require('express');
const router = express.Router();
const { receiveReceipt, analytics } = require('../controllers/communicationController');
const auth = require('../middleware/auth');

// Channel service will POST receipts without auth in our design, but we can protect if needed
router.post('/receipt', receiveReceipt);
router.get('/analytics', auth, analytics);

module.exports = router;
