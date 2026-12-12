import type { APIRoute } from 'astro';

export const prerender = false;

/* Reçoit le formulaire de devis et l'envoie sur Telegram.
   Variables à définir dans Vercel (Settings → Environment Variables) :
   TELEGRAM_BOT_TOKEN (fourni par @BotFather) et TELEGRAM_CHAT_ID. */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const clip = (s: unknown, n = 600) => String(s ?? '').trim().slice(0, n);

function env(name: string): string | undefined {
  return (import.meta.env as Record<string, string | undefined>)[name] ?? process.env[name];
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) =>
    wantsJson ? new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } }) : body.ok ? redirect('/merci', 303) : redirect('/devis?erreur=1', 303);

  let fd: FormData;
  try { fd = await request.formData(); } catch { return reply(400, { ok: false, error: 'Formulaire illisible' }); }

  // Anti-spam : champ piège rempli ou envoi trop rapide (< 3 s) → on fait semblant d'accepter.
  const t = Number(fd.get('t') || 0);
  if (clip(fd.get('website'))) return reply(200, { ok: true });
  if (t && Date.now() - t < 3000) return reply(200, { ok: true });

  const name = clip(fd.get('name'), 120);
  const phone = clip(fd.get('phone'), 40);
  const email = clip(fd.get('email'), 160);
  const services = fd.getAll('services').map((s) => clip(s, 60)).filter(Boolean);
  if (name.length < 2 || phone.replace(/[^\d]/g, '').length < 9) return reply(422, { ok: false, error: 'Nom ou téléphone manquant' });

  const token = env('TELEGRAM_BOT_TOKEN');
  const chatId = env('TELEGRAM_CHAT_ID');
  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN ou TELEGRAM_CHAT_ID manquant');
    return reply(500, { ok: false, error: 'Configuration manquante' });
  }

  const urgent = services.includes('Urgence') || clip(fd.get('delai')) === 'Urgent';
  const tel = phone.replace(/[^\d+]/g, '');
  const waNumber = tel.startsWith('+') ? tel.slice(1) : tel.startsWith('0') ? '590' + tel.slice(1) : tel;
  const lines = [
    `${urgent ? '🚨 <b>URGENT</b> · ' : ''}🌴 <b>Nouvelle demande de devis</b>`,
    '',
    `👤 <b>${esc(name)}</b> (${esc(clip(fd.get('client'), 30) || 'Particulier')})`,
    `📞 <a href="tel:${esc(tel)}">${esc(phone)}</a> · préfère : ${esc(clip(fd.get('contact'), 20) || 'Appel')}`,
    `💬 <a href="https://wa.me/${esc(waNumber)}">Ouvrir WhatsApp</a>`,
    email ? `✉️ ${esc(email)}` : '',
    '',
    `🛠 <b>Travaux :</b> ${esc(services.join(', ') || 'Non précisé')}`,
    `📍 <b>Commune :</b> ${esc(clip(fd.get('commune'), 60) || 'Non précisée')}`,
    `📐 Surface : ${esc(clip(fd.get('surface'), 30) || '–')} · 🌳 Hauteur : ${esc(clip(fd.get('hauteur'), 30) || '–')}`,
    `⏱ Délai : ${esc(clip(fd.get('delai'), 30) || '–')}`,
    clip(fd.get('message')) ? `\n📝 ${esc(clip(fd.get('message'), 1500))}` : '',
    '',
    `<i>Page : ${esc(clip(fd.get('source'), 120))}</i>`,
  ].filter((l) => l !== '');

  const api = `https://api.telegram.org/bot${token}`;
  try {
    const r = await fetch(`${api}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: lines.join('\n'), parse_mode: 'HTML', disable_web_page_preview: true }),
    });
    if (!r.ok) throw new Error(await r.text());

    const photos = fd.getAll('photos').filter((p): p is File => p instanceof File && p.size > 0 && p.size < 8_000_000).slice(0, 4);
    if (photos.length) {
      const media = new FormData();
      media.append('chat_id', chatId);
      media.append('media', JSON.stringify(photos.map((_, i) => ({ type: 'photo', media: `attach://p${i}`, ...(i === 0 ? { caption: `📷 Photos de ${name}` } : {}) }))));
      photos.forEach((p, i) => media.append(`p${i}`, p, `photo-${i + 1}.jpg`));
      const m = await fetch(`${api}/sendMediaGroup`, { method: 'POST', body: media });
      if (!m.ok) console.error('Photos non envoyées', await m.text());
    }
  } catch (err) {
    console.error('Envoi Telegram impossible', err);
    return reply(502, { ok: false, error: 'Envoi impossible' });
  }

  return reply(200, { ok: true });
};
