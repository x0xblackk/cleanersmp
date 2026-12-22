import {isAdmin,unauthorized} from './_auth.js';
export async function onRequestPost({request,env}) {
  if(!await isAdmin(request,env))return unauthorized();
  const setting=await env.DB.prepare("SELECT value FROM settings WHERE key='open'").first();
  if(setting?.value!=='0')return Response.json({error:'Schließe zuerst das Giveaway, bevor du auslost.'},{status:400});
  const rows=await env.DB.prepare('SELECT username FROM entries').all();
  const pool=[...(rows.results??[])];
  if(pool.length<3)return Response.json({error:'Für drei unterschiedliche Gewinner werden mindestens drei Teilnehmer benötigt.'},{status:400});
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const prizes=['Cleaner++','Cleaner+','VIP'];
  await env.DB.prepare('DELETE FROM winners').run();
  const stmt=env.DB.prepare('INSERT INTO winners(prize,username) VALUES(?,?)');
  await env.DB.batch(prizes.map((p,i)=>stmt.bind(p,pool[i].username)));
  return Response.json({winners:prizes.map((prize,i)=>({prize,username:pool[i].username}))});
}
