// Admin chat that receives booking notifications (owner's Telegram account).
const ADMIN_CHAT_ID = 6221811705;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Best-effort admin notification; never throws so bookings/messages still succeed. */
export async function notifyAdmin(lines: string[]) {
  const lovable = process.env['LOVABLE_API_KEY'];
  const tg = process.env['TELEGRAM_API_KEY'];
  if (!lovable || !tg) { console.error('Telegram not configured'); return; }
  try {
    const res = await fetch('https://connector-gateway.lovable.dev/telegram/sendMessage', {
      method: 'POST',
      headers: { Authorization: `Bearer ${lovable}`, 'X-Connection-Api-Key': tg, 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: ADMIN_CHAT_ID, text: lines.map(esc).join('\n').slice(0, 4000), parse_mode: 'HTML' }),
    });
    if (!res.ok) console.error(`Telegram failed [${res.status}]: ${await res.text()}`);
  } catch (e) { console.error('Telegram error', e); }
}
