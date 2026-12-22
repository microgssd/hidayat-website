import { NextResponse, type NextRequest } from 'next/server';
import { isLang } from './lib/i18n';
/** Sends every address without a language to the visitor's language. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];
  if (isLang(first)) return NextResponse.next();
  const saved = req.cookies.get('lang')?.value ?? '';
  const asked = (req.headers.get('accept-language') ?? '').toLowerCase().split(',').map((x) => x.trim().slice(0, 2));
  const lang = isLang(saved) ? saved : asked.find((x) => isLang(x)) ?? 'en';
  const url = req.nextUrl.clone();
  url.pathname = `/${lang}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
