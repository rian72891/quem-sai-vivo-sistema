export const COOKIE='qsv_session';
export async function sessionToken(){
  const secret=process.env.SESSION_SECRET||'dev-secret-troque-em-producao';
  const data=new TextEncoder().encode(`${secret}:quem-sai-vivo-owner`);
  const digest=await crypto.subtle.digest('SHA-256',data);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
export function validPassword(p){
  const expected=process.env.OWNER_PASSWORD||'';
  return Boolean(expected&&p&&String(p)===expected);
}
