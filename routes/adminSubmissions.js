const express = require('express');
const Submission = require('../models/Submission');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Every route below requires a valid admin token.
router.use(requireAdmin);

// GET /api/admin/submissions - list all, newest first
router.get('/', async (req, res) => {
  const submissions = await Submission.find().sort({ createdAt: -1 });
  res.json(submissions);
});

// GET /api/admin/submissions/:id - view one
router.get('/:id', async (req, res) => {
  const submission = await Submission.findById(req.params.id);
  if (!submission) return res.status(404).json({ error: 'Submission not found.' });
  res.json(submission);
});

// PATCH /api/admin/submissions/:id - update status (new / contacted / closed)
router.patch('/:id', async (req, res) => {
  const { status } = req.body;
  const submission = await Submission.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!submission) return res.status(404).json({ error: 'Submission not found.' });
  res.json(submission);
});

// DELETE /api/admin/submissions/:id
router.delete('/:id', async (req, res) => {
  await Submission.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted.' });
});

module.exports = router;
