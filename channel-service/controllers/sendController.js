const axios = require('axios');

const CRM_RECEIPT_URL = process.env.CRM_RECEIPT_URL || 'http://localhost:4000/api/communications/receipt';

function randDelay(min = 500, max = 3000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickNextStatuses() {
  // Return a sequence of statuses to simulate for a message
  // Must include one terminal status like 'failed' or 'delivered', and optionally 'opened'/'clicked'/'read'
  const isFailed = Math.random() < 0.1; // 10% failure
  if (isFailed) return ['failed'];

  // delivered then maybe opened/clicked/read
  const seq = ['delivered'];
  if (Math.random() < 0.6) seq.push('opened');
  if (Math.random() < 0.3) seq.push('clicked');
  if (Math.random() < 0.2) seq.push('read');
  return seq;
}

async function postReceipt(payload) {
  try {
    await axios.post(CRM_RECEIPT_URL, payload, { timeout: 5000 });
  } catch (err) {
    console.error('Failed to post receipt to CRM', err.message || err);
  }
}

exports.sendMessage = async (req, res) => {
  const { customerId, campaignId, recipient, channel, message } = req.body;
  if (!customerId || !campaignId || !recipient || !channel) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  // Immediately respond to sender acknowledging scheduling
  res.json({ ok: true, message: 'Scheduled for delivery' });

  // Simulate asynchronous delivery events
  const statuses = pickNextStatuses();
  let accumulatedDelay = 0;

  statuses.forEach((status) => {
    const delay = randDelay(500, 4000);
    accumulatedDelay += delay;
    setTimeout(() => {
      const payload = { customerId, campaignId, recipient, channel, status };
      postReceipt(payload);
      console.log('Simulated status', status, 'for', recipient);
    }, accumulatedDelay);
  });
};
