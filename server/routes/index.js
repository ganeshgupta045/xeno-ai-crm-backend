const express = require('express');
const router = express.Router();

// Mount API sub-routers
router.use('/auth', require('./auth'));
router.use('/customers', require('./customers'));
router.use('/orders', require('./orders'));
router.use('/campaigns', require('./campaigns'));
router.use('/communications', require('./communications'));
router.use('/ai', require('./ai'));

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = router;
