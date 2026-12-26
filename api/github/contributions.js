export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).send({ data: null, meta: null, error: { code: 'method_not_allowed', message: 'Metode tidak didukung.' } });
  }
  return res.status(503).send({
    data: null,
    meta: { configured: Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_USERNAME) },
    error: { code: 'contributions_not_configured', message: 'Kontribusi GitHub GraphQL belum dikonfigurasi.' },
  });
}
