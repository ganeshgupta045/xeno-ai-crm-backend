const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCustomer, getCustomers, deleteCustomer } = require('../controllers/customerController');

router.post('/', auth, createCustomer);
router.get('/', auth, getCustomers);
router.delete('/:id', auth, deleteCustomer);

module.exports = router;
