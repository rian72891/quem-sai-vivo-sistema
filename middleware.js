import {NextResponse} from 'next/server';
import {COOKIE,sessionToken} from './lib/auth';
export async function middleware(req){
  const {pathname}=req.nextUrl;
  if(pathname.startsWith('/login')||pathname.startsWith('/api/login')) return NextResponse.next();
  if(req.cookies.get(COOKIE)?.value===await sessionToken()) return NextResponse.next();
  const url=req.nextUrl.clone(); url.pathname='/login'; return NextResponse.redirect(url);
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
