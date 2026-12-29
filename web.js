const PARTS = {"gentra.glb": 2, "lacetti.glb": 2};
const real = window.fetch;
window.fetch = async (q, o) => {
  const u = new URL(typeof q === 'string' ? q : q.url, location.href);
  if (!/\.(glb|bin)$/.test(u.pathname)) return real(q, o);
  const n = PARTS[u.pathname.split('/').pop()], L = n ? [...Array(n)].map((_, i) => '.pack' + i) : ['.pack'], R = await Promise.all(L.map(x => real(u.href + x))), bad = R.find(r => !r.ok); if (bad) return bad;
  const body = R.length > 1 ? new Blob(await Promise.all(R.map(r => r.blob()))).stream() : R[0].body;
  return new Response(body.pipeThrough(new DecompressionStream('gzip')), { status: 200 });
};
