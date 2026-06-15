const express = require('express')
const router = express.Router()
const { generateMessage, suggestAudience } = require('../controllers/aiController')
const auth = require('../middleware/auth')

// Protected routes - require authentication
router.post('/generate-message', auth, generateMessage)
router.post('/suggest-audience', auth, suggestAudience)

module.exports = router
