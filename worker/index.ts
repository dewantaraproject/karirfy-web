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

function withHtmlNoCache(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/delete-account" || pathname === "/hapus-akun") {
      return Response.redirect(`${url.origin}/privacy#choices`, 301);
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
        : assetResponse;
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
