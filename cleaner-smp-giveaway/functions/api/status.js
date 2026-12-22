export async function onRequestGet({env}) {
  const count = await env.DB.prepare('SELECT COUNT(*) AS n FROM entries').first();
  const setting = await env.DB.prepare("SELECT value FROM settings WHERE key='open'").first();
  const winners = await env.DB.prepare('SELECT prize, username FROM winners ORDER BY CASE prize WHEN ? THEN 1 WHEN ? THEN 2 ELSE 3 END').bind('Cleaner++','Cleaner+').all();
  return Response.json({count: count?.n ?? 0, open: setting?.value !== '0', winners: winners.results ?? []});
}
