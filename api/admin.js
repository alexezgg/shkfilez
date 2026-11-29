import { put } from '@vercel/blob';
import { authed } from './_auth.js';

const str = (v, n) => String(v ?? '').slice(0, n);
const url = (v) => (/^https?:\/\//i.test(String(v ?? '')) ? str(v, 1000) : '');

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!authed(req.headers['x-admin-password'])) {
    return res.status(401).json({ error: 'Password salah' });
  }
  // GET = cek login
  if (req.method === 'GET') return res.status(200).json({ ok: true });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const b = req.body || {};
  const cats = (Array.isArray(b.cats) ? b.cats : []).slice(0, 200)
    .map((c) => ({ id: str(c.id, 60).replace(/[^a-zA-Z0-9-]/g, ''), name: str(c.name, 80), img: url(c.img) }))
    .filter((c) => c.id && c.name);
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 5000)
    .map((i) => ({
      id: str(i.id, 40), t: str(i.t, 160), c: str(i.c, 60),
      m: str(i.m, 120), link: url(i.link), img: url(i.img),
    }))
    .filter((i) => i.t && i.link);

  try {
    await put('data.json', JSON.stringify({ cats, items }), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Gagal menyimpan' });
  }
}
