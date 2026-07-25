require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const db = require('./db');
const { sendReservationEmails, sendNewsletterWelcome } = require('./mailer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Basic abuse protection on form-submitting endpoints
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------------- Reservations ---------------- */

app.post('/api/reservations', formLimiter, async (req, res) => {
  const { name, email, phone, guests, date, time } = req.body || {};

  if (!name || !email || !phone || !guests || !date || !time) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO reservations (name, email, phone, guests, date, time)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(name, email, phone, guests, date, time);

    // Email sending happens after the row is safely saved, and never
    // blocks or fails the booking itself.
    sendReservationEmails({ name, email, phone, guests, date, time }).catch((err) =>
      console.error('sendReservationEmails error:', err)
    );

    res.status(201).json({ id: info.lastInsertRowid, message: 'Reservation received.' });
  } catch (err) {
    console.error('Reservation insert failed:', err);
    res.status(500).json({ error: 'Something went wrong saving your reservation.' });
  }
});

app.get('/api/reservations', (req, res) => {
  // NOTE: for production, protect this route with authentication
  // before exposing it beyond local/admin use.
  const rows = db.prepare('SELECT * FROM reservations ORDER BY created_at DESC').all();
  res.json(rows);
});

/* ---------------- Newsletter ---------------- */

app.post('/api/newsletter', formLimiter, async (req, res) => {
  const { email } = req.body || {};

  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  try {
    db.prepare('INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)').run(email);
    sendNewsletterWelcome(email).catch((err) => console.error('sendNewsletterWelcome error:', err));
    res.status(201).json({ message: 'Subscribed.' });
  } catch (err) {
    console.error('Newsletter insert failed:', err);
    res.status(500).json({ error: 'Something went wrong subscribing you.' });
  }
});

/* ---------------- Fallback to index.html for direct visits ---------------- */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Taste Haven server running at http://localhost:${PORT}`);
});
