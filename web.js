const real = window.fetch;
window.fetch = async (q, o) => {
  const u = new URL(typeof q === 'string' ? q : q.url, location.href);
  if (!/\.(glb|bin)$/.test(u.pathname)) return real(q, o);
  const r = await real(u.href + '.pack'); if (!r.ok) return r;
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip')), { status: 200 });
};
