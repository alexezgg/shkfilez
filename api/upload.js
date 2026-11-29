import { handleUpload } from '@vercel/blob/client';
import { authed } from './_auth.js';

// Upload langsung dari browser ke Vercel Blob (tanpa batas 4,5 MB function).
export default async function handler(req, res) {
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        if (!authed(clientPayload)) throw new Error('Unauthorized');
        return {
          addRandomSuffix: true,
          maximumSizeInBytes: 500 * 1024 * 1024, // ubah jika perlu
        };
      },
    });
    return res.status(200).json(json);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
