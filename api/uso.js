// /api/uso → cuenta, de forma anónima, cuántas veces se abre cada herramienta y se escucha cada audio.
// No guarda quién es la persona, ni su IP, ni nada de lo que escribe: solo suma 1 al contador del mes.
import { db } from './_comun.js';
export const config = { runtime: 'edge' };
export default async function handler(req) {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  try {
    const d = await req.json(), app = d.app, id = String(d.id || '');
    if (['m', 'g'].includes(app) && /^(a:)?[a-z0-9-]{1,40}$/.test(id)) {
      const mes = new Date(Date.now() + 3600e3).toISOString().slice(0, 7);
      await db('HINCRBY', `uso:${mes}:${app}`, id, 1);
    }
  } catch (e) {}
  return new Response(null, { status: 204 });
}
