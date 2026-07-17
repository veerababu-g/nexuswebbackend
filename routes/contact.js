const express = require('express');
const rateLimit = require('express-rate-limit');
const Submission = require('../models/Submission');
const { sendSubmissionAlert } = require('../utils/mailer');

const router = express.Router();

// Basic abuse protection: max 10 submissions per 15 minutes per IP.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many submissions from this device. Please try again later.' }
});

// POST /api/contact  (public - anyone visiting the site can submit)
router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required.' });
    }

    const submission = await Submission.create({ name, email, phone, service, message });

    // Email you immediately. If email fails, the submission is still saved -
    // we don't want a bad SMTP config to lose a customer enquiry.
    try {
      await sendSubmissionAlert(submission);
    } catch (mailErr) {
      console.error('Email alert failed (submission was still saved):', mailErr.message);
    }

    res.status(201).json({ message: 'Thank you, we will get back to you soon.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
