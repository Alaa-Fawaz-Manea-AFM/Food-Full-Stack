import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

interface CustomJwtPayload {
  userId: string;
  role: string;
}

const intlMiddleware = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const intlResponse = intlMiddleware(request);

  const pathnameWithoutLocale =
    pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";

  const token = request.cookies.get("accessToken")?.value;

  const isCart = pathnameWithoutLocale === "/cart";

  const isOrder =
    pathnameWithoutLocale === "/order" ||
    pathnameWithoutLocale.startsWith("/order/");

  const isAdmin = pathnameWithoutLocale.startsWith("/admin");

  if (!isCart && !isOrder && !isAdmin) {
    return intlResponse;
  }

  const locale = pathname.startsWith("/ar") ? "ar" : "en";

  if (!token) {
    if (isCart) {
      return NextResponse.redirect(new URL(`/${locale}/products`, request.url));
    }

    return NextResponse.redirect(new URL(`/${locale}/log-in`, request.url));
  }

  if (isCart || isOrder) {
    return intlResponse;
  }

  if (isAdmin) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);

      const { payload } = await jwtVerify(token, secret);

      const decoded = payload as unknown as CustomJwtPayload;

      if (decoded.role !== process.env.NEXT_PUBLIC_ROLE_ADMIN) {
        return NextResponse.redirect(new URL(`/${locale}`, request.url));
      }

      return intlResponse;
    } catch {
      return NextResponse.redirect(new URL(`/${locale}/log-in`, request.url));
    }
  }

  return intlResponse;
}

export const config = {
  matcher: [
    "/",
    "/cart",
    "/order",
    "/order/:path*",
    "/admin/:path*",

    "/ar",
    "/en",

    "/ar/cart",
    "/en/cart",

    "/ar/order",
    "/en/order",
    "/ar/order/:path*",
    "/en/order/:path*",

    "/ar/admin/:path*",
    "/en/admin/:path*",

    "/(ar|en)/:path*",

    "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
  ],
};
