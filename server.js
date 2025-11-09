// server.js
const express = require('express');
const crypto = require('crypto');
const app = express();

app.use(express.json({ type: '*/*' })); // accept any content-type

// Health check
app.get('/', (_req, res) => res.send('OK'));

// WhatsApp webhook VERIFY (Meta will call this once when you add the webhook)
app.get('/whatsapp/webhook', (req, res) => {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'dev-token';
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// WhatsApp webhook RECEIVE (your n8n will POST here)
app.post('/whatsapp/webhook', (req, res) => {
  console.log('Incoming webhook body:', JSON.stringify(req.body, null, 2));
  return res.status(200).json({ ok: true });
});

// Example endpoint your n8n calls instead of your old backend
app.post('/v1/lead/whatsapp', (req, res) => {
  const { identifier, name, conversation, page_id } = req.body || {};

  return res.json({
    data: {
      lead_id: 'DEMO_LEAD_123',
      no_answer_sent: 1,
      conversation: Array.isArray(conversation) ? conversation : [],
      identifier,
      name,
      page_id,
    }
  });
});

// Required by Render: listen on the provided PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
