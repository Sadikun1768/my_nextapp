import { NextResponse } from "next/server";
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
 
let locales = ['en', 'bn']
let defaultLocale = 'en'
 


function getLocale(request) {

 const acceptedLanguage = request.headers.get('accept-language') ?? undefined;
  let headers = {'accept-language': acceptedLanguage};
  let languages = new Negotiator({ headers }).languages();
  return match(languages, locales, defaultLocale);
 }

export function proxy(request) {
  
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )
 
  if (pathnameHasLocale) return
 

  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
 
  return NextResponse.redirect(request.nextUrl)
}
 
export const config = {
  matcher: [
   
    '/((?!_next).*)',
  
  ],
}