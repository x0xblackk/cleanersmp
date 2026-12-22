export async function onRequestPost({request,env}) {
  const setting = await env.DB.prepare("SELECT value FROM settings WHERE key='open'").first();
  if (setting?.value === '0') return Response.json({error:'Das Giveaway ist bereits beendet.'},{status:403});
  let body; try { body = await request.json(); } catch { return Response.json({error:'Ungültige Anfrage.'},{status:400}); }
  const username = String(body.username ?? '').trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(username)) return Response.json({error:'Minecraft-Namen müssen 3–16 Zeichen haben und dürfen nur Buchstaben, Zahlen und _ enthalten.'},{status:400});
  try {
    await env.DB.prepare('INSERT INTO entries(username, username_key) VALUES(?, ?)').bind(username, username.toLowerCase()).run();
    return Response.json({message:'Du bist dabei! Viel Glück! 🎄'});
  } catch (e) {
    if (String(e).includes('UNIQUE')) return Response.json({error:'Dieser Minecraft-Name nimmt bereits teil.'},{status:409});
    return Response.json({error:'Teilnahme konnte nicht gespeichert werden.'},{status:500});
  }
}
