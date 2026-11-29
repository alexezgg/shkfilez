import { head, BlobNotFoundError } from '@vercel/blob';

// Publik: dipakai index.html untuk menampilkan kategori & file.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const blob = await head('data.json');
    const r = await fetch(blob.url + '?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('fetch ' + r.status);
    return res.status(200).json(await r.json());
  } catch (e) {
    if (e instanceof BlobNotFoundError) return res.status(200).json({ cats: [], items: [] });
    console.error(e);
    return res.status(500).json({ error: 'Gagal memuat data' });
  }
}
