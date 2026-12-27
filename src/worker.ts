import handler from "vinext/server/fetch-handler";

export * from "vinext/server/fetch-handler";

type FetchArgs = Parameters<typeof handler.fetch>;

interface AssetsFetcher {
  fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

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

const worker = {
  ...handler,
  async fetch(...args: FetchArgs): Promise<Response> {
    const [request, env] = args;
    const { pathname } = new URL(request.url);

    if (
      pathname.startsWith("/_next/static/") &&
      (request.method === "GET" || request.method === "HEAD")
    ) {
      const assets = getAssetsBinding(env);
      if (assets) {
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
    }

    return handler.fetch(...args);
  },
};

export default worker;
