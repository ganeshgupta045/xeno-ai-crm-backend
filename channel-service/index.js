require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const sendRoute = require('./routes/send');

app.use(cors());
app.use(express.json());

app.use('/send', sendRoute);

app.get('/', (req, res) => res.json({ ok: true, message: 'Channel service running' }));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Channel service listening on ${PORT}`));
