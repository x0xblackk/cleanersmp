const enc = new TextEncoder();
function b64(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function sign(value,secret){const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await crypto.subtle.sign('HMAC',key,enc.encode(value)))}
export async function makeCookie(env){const expiry=Date.now()+8*60*60*1000;const value=String(expiry);const sig=await sign(value,env.SESSION_SECRET);return `cleaner_admin=${value}.${sig}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`}
export async function isAdmin(request,env){const raw=request.headers.get('Cookie')||'';const m=raw.match(/(?:^|;\s*)cleaner_admin=(\d+)\.([A-Za-z0-9_-]+)/);if(!m||!env.SESSION_SECRET)return false;const expiry=Number(m[1]);if(!Number.isFinite(expiry)||expiry<Date.now())return false;return (await sign(m[1],env.SESSION_SECRET))===m[2]}
export function unauthorized(){return Response.json({error:'Bitte zuerst als Admin anmelden.'},{status:401})}
