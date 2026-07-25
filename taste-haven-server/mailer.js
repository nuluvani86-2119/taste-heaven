const nodemailer = require('nodemailer');

const restaurantName = process.env.RESTAURANT_NAME || 'Taste Haven';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Notifies the restaurant inbox of a new reservation, and sends
 * the guest a confirmation email. Failures are logged but never
 * thrown — a broken mail server should not break the booking.
 */
async function sendReservationEmails(reservation) {
  const { name, email, phone, guests, date, time } = reservation;
  const fromAddress = process.env.FROM_EMAIL || process.env.SMTP_USER;
  const notifyTo = process.env.RESTAURANT_NOTIFY_EMAIL;

  const staffHtml = `
    <h2>New Reservation Request</h2>
    <table cellpadding="6" style="border-collapse:collapse;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
      <tr><td><strong>Guests</strong></td><td>${escapeHtml(guests)}</td></tr>
      <tr><td><strong>Date</strong></td><td>${escapeHtml(date)}</td></tr>
      <tr><td><strong>Time</strong></td><td>${escapeHtml(time)}</td></tr>
    </table>
  `;

  const guestHtml = `
    <div style="font-family:Georgia,serif; color:#1a1509; padding:24px;">
      <h2 style="color:#8a6d1f;">Thank you, ${escapeHtml(name)}!</h2>
      <p>We've received your reservation request at <strong>${restaurantName}</strong>:</p>
      <ul>
        <li><strong>Date:</strong> ${escapeHtml(date)}</li>
        <li><strong>Time:</strong> ${escapeHtml(time)}</li>
        <li><strong>Guests:</strong> ${escapeHtml(guests)}</li>
      </ul>
      <p>Our team will confirm your table shortly. If you need to make changes, just reply to this email.</p>
      <p style="margin-top:24px;">— The ${restaurantName} Team</p>
    </div>
  `;

  const jobs = [];

  if (notifyTo) {
    jobs.push(
      transporter.sendMail({
        from: fromAddress,
        to: notifyTo,
        subject: `New reservation — ${name} — ${date} ${time}`,
        html: staffHtml,
        replyTo: email,
      })
    );
  }

  jobs.push(
    transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: `Your reservation at ${restaurantName}`,
      html: guestHtml,
    })
  );

  const results = await Promise.allSettled(jobs);
  results.forEach((r) => {
    if (r.status === 'rejected') {
      console.error('Email send failed:', r.reason?.message || r.reason);
    }
  });
}

async function sendNewsletterWelcome(email) {
  const fromAddress = process.env.FROM_EMAIL || process.env.SMTP_USER;
  try {
    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: `Welcome to the ${restaurantName} table`,
      html: `
        <div style="font-family:Georgia,serif; color:#1a1509; padding:24px;">
          <h2 style="color:#8a6d1f;">You're on the list.</h2>
          <p>Thanks for subscribing to ${restaurantName}'s newsletter — expect seasonal menus and exclusive invitations in your inbox.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Newsletter email failed:', err.message);
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = { sendReservationEmails, sendNewsletterWelcome, transporter };
