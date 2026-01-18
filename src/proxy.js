import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // 1️⃣ Read theme cookie (your existing logic)
  const theme = request.cookies.get("theme")?.value ?? "light";

  // 2️⃣ Verify NextAuth JWT
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // 3️⃣ Protect routes
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // // 4️⃣ Role-based protection
  // if (pathname.startsWith("/admin") && token.role !== "admin") {
  //   return NextResponse.redirect(new URL("/unauthorized", request.url));
  // }

  // if (pathname.startsWith("/staff") && token.role !== "staff") {
  //   return NextResponse.redirect(new URL("/unauthorized", request.url));
  // }

  // if (pathname.startsWith("/citizen") && token.role !== "citizen") {
  //   return NextResponse.redirect(new URL("/unauthorized", request.url));
  // }

  // 5️⃣ Continue request & expose data to SSR
  const response = NextResponse.next();

  response.headers.set("x-theme", theme);
  response.headers.set("x-user-role", token.role);
  response.headers.set("x-user-id", token.id);

  return response;
}

export const config = {
  matcher: ["/add-item/:path*"],
};
