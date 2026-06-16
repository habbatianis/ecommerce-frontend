import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getMiddlewareSettings } from "@/lib/settings-cache";

const PUBLIC_FILE = /\.(.*)$/;

export const middleware = async (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  if (PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  if (!cookies().has("token") && (pathname.includes("/profile") || pathname.includes("/orders"))) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    return NextResponse.redirect(loginUrl, 302);
  }

  const settings = await getMiddlewareSettings();
  const uiType = ["2", "3", "4"].find((type) => type === settings?.ui_type);

  if (!!uiType && (pathname === "/" || pathname === "/products")) {
    return NextResponse.rewrite(
      new URL(`${pathname === "/" ? `/home-${uiType}` : `${pathname}-${uiType}`}`, request.url)
    );
  }

  if (pathname.startsWith("/shops/") && !!uiType) {
    return NextResponse.rewrite(new URL(pathname.replace("shops", `shops-${uiType}`), request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js).*)"],
};
