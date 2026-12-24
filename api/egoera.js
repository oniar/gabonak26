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
        if (req.method === 'GET' && req.query && req.query.berria === '1') {
            await redis(['INCR', 'baserri:txanda']);
            await redis(['DEL', 'baserri:kash', 'baserri:inyat']);
            return res.json({ ok: true, mezua: 'Eginda! Hasieratik hasiko dira.' });
        }
        if (req.method === 'POST') {
            const { nor, n, txanda, berria } = req.body || {};
            if (berria === true) {
                await redis(['INCR', 'baserri:txanda']);
                await redis(['DEL', 'baserri:kash', 'baserri:inyat']);
                return res.json({ ok: true });
            }
            if (!['kash', 'inyat'].includes(nor) || !(Number.isInteger(n) && n >= 0 && n <= 100)) return res.status(400).json({});
            const orain = +(await redis(['GET', 'baserri:txanda'])) || 0;
            if (txanda === orain) await redis(['SET', 'baserri:' + nor, n, 'EX', 604800]);
            return res.json({ ok: true });
        }
        const [kash, inyat, t] = await redis(['MGET', 'baserri:kash', 'baserri:inyat', 'baserri:txanda']);
        res.json({ kash: +kash || 0, inyat: +inyat || 0, txanda: +t || 0 });
    } catch { res.status(500).json({}); }
};