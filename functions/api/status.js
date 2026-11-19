// Pages Function : vérifie en direct si mes projets répondent (statut + temps de réponse).
// Appelée par la page d'accueil toutes les 60 s ; résultat mis en cache 60 s.
const TARGETS = [
  ['SkyTrace', 'https://skytrace-83z.pages.dev/'],
  ['IT Security Assistant', 'https://it-security-assistant-v2.vercel.app/'],
  ['Shkhenim', 'https://shkhenim.pages.dev/'],
  ['Yom Beyomo', 'https://yom-beyomo.pages.dev/'],
  ['Market & News', 'https://market-news-7q6.pages.dev/'],
  ['Price Comparator', 'https://pricecomparator.shmouel6.workers.dev/']
];

const check = async ([name, url]) => {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(8000), headers: { 'user-agent': 'srv-samuel-01-status/1.0' } });
    return { name, url, up: r.status < 500, code: r.status, ms: Date.now() - t0 };
  } catch (e) {
    return { name, url, up: false, code: 0, ms: null };
  }
};

export async function onRequestGet({ request, waitUntil }) {
  const cache = caches.default;
  const key = new Request(new URL('/api/status', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  const results = await Promise.all(TARGETS.map(check));
  const res = new Response(JSON.stringify({ checkedAt: new Date().toISOString(), results }), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60' }
  });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
