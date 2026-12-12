/*
  Toegang Chemistrytools — draait als Cloudflare Worker vóór elke pagina.

  Zonder geldige toegangscode wordt er niets geladen: geen tool, geen broncode.
  De codes staan NIET in deze code, maar in twee geheime instellingen van de
  Worker (Settings → Variables and Secrets):

    GEHEIM  willekeurige lange tekst (ondertekent de inlog-cookie)
    CODES   JSON, bijvoorbeeld:
            {"docent":   {"Lennart": "kobalt-zwavel-73"},
             "leerling": {"V3A": "argon-41", "V3B": "neon-58", "5V": "fosfor-27"}}

  Code intrekken of verversen = de code in CODES aanpassen. Wie met de oude code
  was ingelogd, moet daarna opnieuw inloggen.

  Inloggen kan op twee manieren:
    1. het inlogscherm (verschijnt vanzelf);
    2. een link met ?k=CODE (bijv. in een deck). De code verdwijnt daarna uit de adresbalk.
*/

const COOKIE = 'ct_toegang';
const INLOG = '/toegang';
const UITLOG = '/uitloggen';
const DAGEN = { leerling: 200, docent: 365 };
// Alleen met een docentcode: het overzicht van alle tools en het Wonderland-bord.
// (Cloudflare haalt .html van adressen af; daarom vergelijken zonder .html en zonder 'index'.)
const ALLEEN_DOCENT = ['/', '/wonderland/bord'];
const ontsleutel = p => { try { return decodeURIComponent(p); } catch (e) { return p; } };
const kaal = p => ontsleutel(p).replace(/(.)\/$/, '$1').replace(/\.html$/i, '').replace(/\/index$/i, '/').toLowerCase();

const enc = new TextEncoder();
const norm = s => String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, '');

function b64url(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function vanB64url(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return atob(s);
}
async function hmac(geheim, tekst) {
  const sleutel = await crypto.subtle.importKey('raw', enc.encode(geheim), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', sleutel, enc.encode(tekst)));
}
async function vingerafdruk(code) {
  const h = await crypto.subtle.digest('SHA-256', enc.encode('ct|' + norm(code)));
  return b64url(h).slice(0, 16);
}
function gelijk(a, b) {
  if (a.length !== b.length) return false;
  let v = 0;
  for (let i = 0; i < a.length; i++) v |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return v === 0;
}

function leesCodes(env) {
  try {
    const c = JSON.parse(env.CODES || '{}');
    return { docent: c.docent || {}, leerling: c.leerling || {} };
  } catch (e) {
    return null;
  }
}
function zoekCode(codes, invoer) {
  const c = norm(invoer);
  if (c.length < 4) return null;
  for (const rol of ['docent', 'leerling']) {
    for (const [naam, code] of Object.entries(codes[rol])) {
      if (gelijk(norm(code), c)) return { rol, naam, code };
    }
  }
  return null;
}

async function maakCookie(env, wie) {
  const dagen = DAGEN[wie.rol];
  const tot = Date.now() + dagen * 864e5;
  const inhoud = [wie.rol, wie.naam, tot, await vingerafdruk(wie.code)].join('|');
  const waarde = b64url(enc.encode(inhoud)) + '.' + (await hmac(env.GEHEIM, inhoud));
  return `${COOKIE}=${waarde}; Path=/; Max-Age=${dagen * 86400}; HttpOnly; Secure; SameSite=Lax`;
}
const wisCookie = () => `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

async function leesCookie(request, env, codes) {
  const kop = request.headers.get('Cookie') || '';
  const m = kop.match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
  if (!m) return null;
  const [deel, sig] = m[1].split('.');
  if (!deel || !sig) return null;
  let inhoud;
  try { inhoud = new TextDecoder().decode(Uint8Array.from(vanB64url(deel), ch => ch.charCodeAt(0))); }
  catch (e) { return null; }
  if (!gelijk(await hmac(env.GEHEIM, inhoud), sig)) return null;
  const [rol, naam, tot, vinger] = inhoud.split('|');
  if (!(rol in DAGEN) || Number(tot) < Date.now()) return null;
  const code = codes[rol][naam];
  if (!code || !gelijk(await vingerafdruk(code), vinger)) return null; // code ingetrokken of veranderd
  return { rol, naam };
}

function veiligTerug(t) {
  return typeof t === 'string' && t.startsWith('/') && !t.startsWith('//') && !t.startsWith('/\\') ? t : '/';
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function pagina(titel, inhoud, status = 200, extraKoppen = {}) {
  const html = `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(titel)} · Chemistrytools</title>
<style>
:root{--acc:#1F5FBF;--acc-d:#174a96;--soft:#E8F0FC;--err:#C62828;--err-soft:#FDECEC;--muted:#595959;--line:#D5DCE8;--bg:#F6F8FB;--text:#1d2330}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
header{background:var(--acc);color:#fff}
header div{max-width:520px;margin:0 auto;padding:14px 16px;font-size:1.4rem;font-weight:650}
main{max-width:520px;margin:40px auto;padding:0 16px}
.kaart{background:#fff;border:1px solid var(--line);border-radius:12px;padding:24px}
h1{font-size:1.25rem;margin:0 0 6px}
p{line-height:1.5;margin:8px 0}
label{display:block;font-weight:600;margin:18px 0 6px}
input{width:100%;font:inherit;font-size:1.1rem;padding:10px 12px;border:1.5px solid var(--line);border-radius:8px}
input:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--soft)}
button,.knop{display:inline-block;margin-top:16px;font:inherit;font-weight:600;color:#fff;background:var(--acc);border:none;border-radius:8px;padding:10px 20px;cursor:pointer;text-decoration:none}
button:hover,.knop:hover{background:var(--acc-d)}
.fout{background:var(--err-soft);color:var(--err);border-radius:8px;padding:8px 12px;margin-top:14px}
.klein{color:var(--muted);font-size:.9rem}
footer{max-width:520px;margin:24px auto;padding:0 16px;color:var(--muted);font-size:.85rem}
</style></head>
<body><header><div>Chemistrytools</div></header>
<main><div class="kaart">${inhoud}</div></main>
<footer>© Lennart Beun · alle rechten voorbehouden</footer>
</body></html>`;
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', ...extraKoppen },
  });
}

function inlogPagina(terug, fout, status = 401) {
  return pagina('Inloggen', `
<h1>Toegangscode</h1>
<p>Vul de code in die je van je docent hebt gekregen. Je hoeft dit op deze laptop maar één keer te doen.</p>
<form method="post" action="${INLOG}">
  <input type="hidden" name="terug" value="${esc(terug)}">
  <label for="code">Code</label>
  <input id="code" name="code" autocomplete="off" autocapitalize="off" spellcheck="false" autofocus required>
  ${fout ? `<div class="fout">${esc(fout)}</div>` : ''}
  <button type="submit">Inloggen</button>
</form>`, status);
}

function doorsturen(naar, cookie) {
  const koppen = { Location: naar, 'Cache-Control': 'no-store' };
  if (cookie) koppen['Set-Cookie'] = cookie;
  return new Response(null, { status: 303, headers: koppen });
}

async function verwerk(request, env, next) {
  const url = new URL(request.url);
  const pad = url.pathname;

  if (pad === '/robots.txt') {
    return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain' } });
  }

  const codes = env.GEHEIM && env.CODES ? leesCodes(env) : null;
  if (!codes) {
    const fouten = [];
    if (!env.GEHEIM) fouten.push('De instelling <strong>GEHEIM</strong> ontbreekt.');
    if (!env.CODES) fouten.push('De instelling <strong>CODES</strong> ontbreekt.');
    else if (!leesCodes(env)) fouten.push('<strong>CODES</strong> is er wel, maar is geen geldige JSON (controleer aanhalingstekens en accolades).');
    const namen = Object.keys(env).filter(k => k !== 'ASSETS').map(esc).join(', ') || 'geen';
    return pagina('Niet ingesteld', `<h1>Nog niet ingesteld</h1><p>${fouten.join('<br>')}</p><p class="klein">Gevonden instellingen: ${namen}</p>`, 503);
  }

  if (pad === UITLOG) {
    const r = doorsturen(INLOG, wisCookie());
    r.headers.append('Set-Cookie', 'ct_klas=; Path=/; Max-Age=0; Secure; SameSite=Lax');
    return r;
  }

  // Inloggen via een link met ?k=CODE
  if (url.searchParams.has('k')) {
    const wie = zoekCode(codes, url.searchParams.get('k'));
    url.searchParams.delete('k');
    const terug = url.pathname + (url.search || '') + url.hash;
    if (!wie) return inlogPagina(terug, 'Deze link bevat geen geldige code. Vul je code hieronder in.');
    return doorsturen(terug, await maakCookie(env, wie));
  }

  if (pad === INLOG) {
    if (request.method === 'POST') {
      const form = await request.formData();
      const terug = veiligTerug(form.get('terug'));
      const wie = zoekCode(codes, form.get('code'));
      if (!wie) {
        await new Promise(r => setTimeout(r, 600)); // raden afremmen
        return inlogPagina(terug, 'Deze code klopt niet. Controleer de spelling.');
      }
      return doorsturen(terug, await maakCookie(env, wie));
    }
    return inlogPagina(veiligTerug(url.searchParams.get('terug')), '', 200);
  }

  const wie = await leesCookie(request, env, codes);
  if (!wie) return inlogPagina(pad + url.search, '');

  if (ALLEEN_DOCENT.includes(kaal(pad)) && wie.rol !== 'docent') {
    return pagina('Ingelogd', `
<h1>Je bent ingelogd</h1>
<p>Klas: <strong>${esc(wie.naam)}</strong></p>
<p>Open de tool via de link van je docent.</p>
<p class="klein"><a href="${UITLOG}">Uitloggen</a></p>`);
  }

  const antwoord = await next();
  const res = new Response(antwoord.body, antwoord);
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'private, no-cache');
  // De tools lezen de klas uit dit (leesbare) cookie en gebruiken die als klascode.
  const klas = wie.rol === 'leerling' ? wie.naam : '';
  const nu = ((request.headers.get('Cookie') || '').match(/(?:^|;\s*)ct_klas=([^;]*)/) || [])[1] || '';
  if (nu !== encodeURIComponent(klas)) {
    res.headers.append('Set-Cookie', klas
      ? `ct_klas=${encodeURIComponent(klas)}; Path=/; Max-Age=${DAGEN.leerling * 86400}; Secure; SameSite=Lax`
      : 'ct_klas=; Path=/; Max-Age=0; Secure; SameSite=Lax');
  }
  return res;
}

export default {
  fetch(request, env) {
    return verwerk(request, env, () => env.ASSETS.fetch(request));
  },
};
