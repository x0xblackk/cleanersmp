import {isAdmin,unauthorized} from '../_auth.js';
export async function onRequestDelete({request,env,params}){if(!await isAdmin(request,env))return unauthorized();const id=Number(params.id);if(!Number.isSafeInteger(id)||id<1)return Response.json({error:'Ungültige ID.'},{status:400});await env.DB.prepare('DELETE FROM entries WHERE id=?').bind(id).run();return Response.json({ok:true})}
