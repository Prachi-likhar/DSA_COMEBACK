export function requireAdmin(req, res, next) {
  const configured = process.env.ADMIN_SECRET;
  if (!configured) {
    return res.status(503).json({
      error: 'Admin access is not configured. Set ADMIN_SECRET in server/.env.',
    });
  }
  const provided = req.headers['x-admin-secret'] || '';
  if (!provided || provided !== configured) {
    return res.status(403).json({ error: 'Invalid admin secret.' });
  }
  next();
}
