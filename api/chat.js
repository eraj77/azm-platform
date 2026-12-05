// Live provider calls intentionally disabled until authentication and quotas exist.
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({error:'Method not allowed'});
  }
  return res.status(503).json({error:'Live AI is disabled. Authentication, usage limits and provider configuration are required.'});
};
