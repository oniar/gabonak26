// Partidaren aurrerapena gordetzen du (Upstash Redis)
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error('redis');
  return (await r.json()).result;
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(503).json({ errorea: 'Redis konfiguratu gabe' });
  try {
    if (req.method === 'POST') {
      const { nor, n } = req.body || {};
        if (!['kash', 'inyat'].includes(nor) || !(Number.isInteger(n) && n >= 0 && n <= 100)) return res.status(400).json({});      await redis(['SET', 'baserri:' + nor, n, 'EX', 604800]);
      return res.json({ ok: true });
    }
    const [kash, inyat] = await redis(['MGET', 'baserri:kash', 'baserri:inyat']);
    res.json({ kash: +kash || 0, inyat: +inyat || 0 });
  } catch { res.status(500).json({}); }
};
