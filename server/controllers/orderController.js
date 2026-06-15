const Order = require('../models/Order');
const Customer = require('../models/Customer');

// Create order and update customer totals
exports.createOrder = async (req, res) => {
  try {
    const { customerId, amount, products, orderDate } = req.body;
    const order = new Order({ customerId, amount, products, orderDate });
    await order.save();

    // Update customer stats
    const customer = await Customer.findById(customerId);
    if (customer) {
      customer.totalSpent = (customer.totalSpent || 0) + amount;
      customer.lastOrderDate = orderDate || new Date();
      customer.orderCount = (customer.orderCount || 0) + 1;
      await customer.save();
    }

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('customerId').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
