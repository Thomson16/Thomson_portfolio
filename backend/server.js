/**
 * Thomson Portfolio — Backend
 * Simple Express server that handles the contact form.
 * - Validates input
 * - Saves every message to messages.json (so nothing is ever lost)
 * - Optionally emails you the message via Nodemailer (if SMTP env vars are set)
 *
 * Run:
 *   cd backend
 *   npm install
 *   npm start
 *
 * The server runs on http://localhost:5000 by default.
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

app.use(cors());
app.use(express.json());

// Serve the website itself (index.html, css/, js/, assets/) from the same server
app.use(express.static(path.join(__dirname, '..')));

/* ---------- helpers ---------- */
function readMessages() {
  if (!fs.existsSync(MESSAGES_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function saveMessage(entry) {
  const all = readMessages();
  all.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(all, null, 2));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------- optional email sending ---------- */
let transporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  const nodemailer = require('nodemailer');
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/* ---------- routes ---------- */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Name, email, and message are all required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message is too long.' });
  }

  const entry = {
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message).slice(0, 5000),
    receivedAt: new Date().toISOString(),
  };

  saveMessage(entry);

  // Try to send an email notification if SMTP is configured. Never fail the
  // request just because email sending failed — the message is already saved.
  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
        replyTo: entry.email,
        subject: `New portfolio message from ${entry.name}`,
        text: `From: ${entry.name} <${entry.email}>\n\n${entry.message}`,
      });
    } catch (err) {
      console.error('Email send failed (message was still saved):', err.message);
    }
  }

  res.json({ ok: true, message: 'Thanks! Your message has been received.' });
});

app.get('/api/messages', (req, res) => {
  // Simple endpoint for you to check incoming messages.
  // In production, protect this with auth before deploying publicly.
  res.json(readMessages());
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ✅  Portfolio is running!');
  console.log(`  🌐  Open this in your browser:  http://localhost:${PORT}`);
  console.log(`  📨  Contact messages saved to:  backend/messages.json`);
  console.log('');
});
