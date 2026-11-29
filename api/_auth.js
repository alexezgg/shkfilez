import { createHash, timingSafeEqual } from 'node:crypto';

// Cek password admin (dari env ADMIN_PASSWORD) dengan perbandingan aman.
export function authed(pw) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real || typeof pw !== 'string') return false;
  const a = createHash('sha256').update(pw).digest();
  const b = createHash('sha256').update(real).digest();
  return timingSafeEqual(a, b);
}
