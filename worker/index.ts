interface Env {
  ASSETS: {
    fetch: (request: Request | string) => Promise<Response>;
  };
}

const EXACT_HTML_ROUTES: Record<string, string> = {
  "/privacy": "/privacy.html",
  "/terms": "/terms.html",
  "/support": "/support.html",
};

const STATIC_ASSET_RE =
  /\.(?:js|mjs|css|map|wasm|json|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|xml|txt)$/i;

function isStaticAssetPath(pathname: string): boolean {
  return pathname.startsWith("/assets/") || STATIC_ASSET_RE.test(pathname);
}

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

function withSecurityHeaders(response: Response, noCacheHtml = false): Response {
  const headers = new Headers(response.headers);
  if (noCacheHtml) {
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  }
  headers.set("X-Frame-Options", "DENY");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Content-Security-Policy", CSP_POLICY);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function withHtmlNoCache(response: Response): Response {
  return withSecurityHeaders(response, true);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/delete-account" || pathname === "/hapus-akun") {
      return Response.redirect(`${url.origin}/privacy#choices`, 301);
    }

    if (pathname === "/app" || pathname.startsWith("/app/")) {
      const subPath = pathname === "/app" ? "" : pathname.slice("/app".length);
      return Response.redirect(`${url.origin}/dashboard${subPath}${url.search}`, 302);
    }

    if (EXACT_HTML_ROUTES[pathname]) {
      const targetUrl = new URL(EXACT_HTML_ROUTES[pathname], url.origin);
      const res = await env.ASSETS.fetch(new Request(targetUrl.toString(), request));
      return withHtmlNoCache(res);
    }

    if (
      pathname === "/login" ||
      pathname === "/dashboard" ||
      pathname.startsWith("/dashboard/")
    ) {
      const appUrl = new URL("/app.html", url.origin);
      const res = await env.ASSETS.fetch(new Request(appUrl.toString(), request));
      return withHtmlNoCache(res);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return pathname === "/" || pathname.endsWith(".html")
        ? withHtmlNoCache(assetResponse)
        : withSecurityHeaders(assetResponse, false);
    }

    // Never return index.html (text/html) for missing hashed JS/CSS chunks or static files
    if (isStaticAssetPath(pathname)) {
      return assetResponse;
    }

    const landingUrl = new URL("/index.html", url.origin);
    const res = await env.ASSETS.fetch(new Request(landingUrl.toString(), request));
    return withHtmlNoCache(res);
  },
};
