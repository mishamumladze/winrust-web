import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOST = "winrust.dev";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/**
 * The apex domain is canonical. Requests that arrive on www (or any other alias attached
 * to the Worker) get one permanent redirect to the same path on winrust.dev.
 */
export function proxy(request: NextRequest) {
  const hostname = request.headers.get("host")?.split(":")[0]?.toLowerCase();

  if (hostname && hostname !== CANONICAL_HOST && !LOCAL_HOSTS.has(hostname)) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
