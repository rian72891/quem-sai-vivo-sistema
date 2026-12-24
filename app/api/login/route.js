import {NextResponse} from 'next/server';
import {COOKIE,sessionToken,validPassword} from '../../../lib/auth';
export async function POST(req){
  const {password}=await req.json().catch(()=>({}));
  if(!validPassword(password)) return NextResponse.json({error:'Senha incorreta ou OWNER_PASSWORD não configurada.'},{status:401});
  const res=NextResponse.json({ok:true});
  res.cookies.set(COOKIE,await sessionToken(),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:60*60*24*30});
  return res;
}
