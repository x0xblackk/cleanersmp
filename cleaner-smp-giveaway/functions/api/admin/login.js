import {makeCookie} from './_auth.js';
export async function onRequestPost({request,env}) {
  let body;try{body=await request.json()}catch{return Response.json({error:'Ungültige Anfrage.'},{status:400})}
  if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET)return Response.json({error:'Admin-Secrets sind auf dem Server noch nicht eingerichtet.'},{status:500});
  const a=new TextEncoder().encode(String(body.password??'')),b=new TextEncoder().encode(env.ADMIN_PASSWORD);
  let diff=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)diff|=(a[i]||0)^(b[i]||0);
  if(diff!==0)return Response.json({error:'Passwort ist falsch.'},{status:401});
  return new Response(JSON.stringify({ok:true}),{headers:{'Content-Type':'application/json','Set-Cookie':await makeCookie(env)}});
}
