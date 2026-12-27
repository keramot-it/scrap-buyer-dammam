import handler from "vinext/server/fetch-handler";

export * from "vinext/server/fetch-handler";

type FetchArgs = Parameters<typeof handler.fetch>;

interface AssetsFetcher {
  fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

const inlineCssCache = new Map<string, string>();
const STYLESHEET_LINK_RE =
  /<link\b[^>]*\brel=(?:"stylesheet"|'stylesheet')[^>]*>/gi;
const PRELOAD_STYLE_LINK_RE =
  /<link\b[^>]*\brel=(?:"preload"|'preload')[^>]*\bas=(?:"style"|'style')[^>]*>/gi;

function getAssetsBinding(env: unknown): AssetsFetcher | undefined {
  if (
    env &&
    typeof env === "object" &&
    "ASSETS" in env &&
    env.ASSETS &&
    typeof (env.ASSETS as AssetsFetcher).fetch === "function"
  ) {
    return env.ASSETS as AssetsFetcher;
  }
  return undefined;
}

function getHtmlAttr(tag: string, name: string): string | null {
  const match = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, "i").exec(tag);
  return match ? (match[1] ?? match[2] ?? null) : null;
}

function escapeStyleContent(css: string): string {
  return css.replace(/<\/style/gi, "<\\/style");
}

function escapeHtmlAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

async function loadStaticCss(
  assets: AssetsFetcher,
  requestUrl: string,
  href: string
): Promise<string | null> {
  if (!href.startsWith("/_next/static/css/")) return null;
  const cached = inlineCssCache.get(href);
  if (cached !== undefined) return cached;

  try {
    const assetUrl = new URL(href, requestUrl);
    const res = await assets.fetch(new Request(assetUrl.toString()));
    if (!res.ok) return null;
    const css = await res.text();
    inlineCssCache.set(href, css);
    return css;
  } catch {
    return null;
  }
}

async function inlineStylesheetsInHtml(
  response: Response,
  requestUrl: string,
  assets: AssetsFetcher
): Promise<Response> {
  const html = await response.text();
  const matches = html.match(STYLESHEET_LINK_RE);
  if (!matches || matches.length === 0) {
    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  const inlinedHrefs = new Set<string>();
  const replacements = new Map<string, string>();

  for (const tag of matches) {
    if (replacements.has(tag)) continue;
    const href = getHtmlAttr(tag, "href");
    if (!href || !href.startsWith("/_next/static/css/")) continue;

    const css = await loadStaticCss(assets, requestUrl, href);
    if (css === null) continue;

    const precedence =
      getHtmlAttr(tag, "data-precedence") ??
      getHtmlAttr(tag, "precedence") ??
      "next";
    const safeHref = escapeHtmlAttr(href);
    const safePrecedence = escapeHtmlAttr(precedence);

    replacements.set(
      tag,
      `<style data-inline-css="" data-precedence="${safePrecedence}" data-href="${safeHref}">${escapeStyleContent(css)}</style>`
    );
    inlinedHrefs.add(href);
  }

  if (replacements.size === 0) {
    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  let updatedHtml = html;
  for (const [originalTag, styleTag] of replacements) {
    updatedHtml = updatedHtml.replaceAll(originalTag, styleTag);
  }

  // Drop redundant style preload tags for stylesheets we already inlined.
  updatedHtml = updatedHtml.replace(PRELOAD_STYLE_LINK_RE, (tag) => {
    const href = getHtmlAttr(tag, "href");
    return href && inlinedHrefs.has(href) ? "" : tag;
  });

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");

  return new Response(updatedHtml, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const worker = {
  ...handler,
  async fetch(...args: FetchArgs): Promise<Response> {
    const [request, env] = args;
    const { pathname } = new URL(request.url);
    const assets = getAssetsBinding(env);

    if (
      pathname.startsWith("/_next/static/") &&
      (request.method === "GET" || request.method === "HEAD") &&
      assets
    ) {
      const assetResponse = await assets.fetch(request);
      const headers = new Headers(assetResponse.headers);
      const isCacheableSuccess =
        (assetResponse.status >= 200 && assetResponse.status < 300) ||
        assetResponse.status === 304;

      if (isCacheableSuccess) {
        headers.set("Cache-Control", "public, max-age=31536000, immutable");
      } else {
        headers.set("Cache-Control", "no-store, must-revalidate");
      }

      const body =
        assetResponse.status === 204 || assetResponse.status === 304
          ? null
          : assetResponse.body;

      return new Response(body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    const response = await handler.fetch(...args);

    const contentType = response.headers.get("content-type") ?? "";
    if (
      assets &&
      request.method === "GET" &&
      contentType.includes("text/html")
    ) {
      return inlineStylesheetsInHtml(response, request.url, assets);
    }

    return response;
  },
};

export default worker;
