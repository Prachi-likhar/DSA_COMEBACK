export function errorHandler(err, _req, res, _next) {
  console.error('[API Error]', err.message);
  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.message || 'Something went wrong. Please try again.',
  });
}

export function notFound(_req, res) {
  res.status(404).json({ error: 'Endpoint not found' });
}
