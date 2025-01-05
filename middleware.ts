import {NextRequest, NextResponse} from "next/server";
import {match} from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

const acceptedLocales = ['en', 'de']

function getLocale(request: NextRequest) {
    const headers = Object.fromEntries(request.headers.entries());
    const languages = new Negotiator({headers}).languages();
    const defaultLocale = 'de';

    return match(languages, acceptedLocales, defaultLocale);
}

export function middleware(request: NextRequest) {
    // Check if there is any supported locale in the pathname
    const {pathname} = request.nextUrl
    const pathnameHasLocale = acceptedLocales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    if (pathnameHasLocale) return

    // Redirect if there is no locale
    const locale = getLocale(request)
    request.nextUrl.pathname = `/${locale}${pathname}`
    // e.g. incoming request is /products
    // The new URL is now /en-US/products
    return NextResponse.redirect(request.nextUrl)
}

export const config = {
    matcher: [
        // Skip all internal paths (_next)
        '/((?!_next).*)',
        // Optional: only run on root (/) URL
        // '/'
    ],
}