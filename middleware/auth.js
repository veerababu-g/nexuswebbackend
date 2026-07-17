const jwt = require('jsonwebtoken');

// Protects any route it's attached to. Expects: Authorization: Bearer <token>
// This is the ONLY way into /api/admin/* routes - there is no fallback,
// no default password, and no way to view submissions without a valid token.
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Not authenticated. Please log in.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = payload; // { id, email }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
  }
}

module.exports = { requireAdmin };
