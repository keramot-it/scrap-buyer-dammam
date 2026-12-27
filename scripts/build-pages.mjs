import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const stashDir = path.join(rootDir, '.pages-export-stash');

const dynamicEntries = [
  {
    src: path.join(rootDir, 'src', 'middleware.ts'),
    dst: path.join(stashDir, 'middleware.ts'),
  },
  {
    src: path.join(rootDir, 'src', 'app', '[locale]', '[...notFound]'),
    dst: path.join(stashDir, '[...notFound]'),
  },
];

const PAGES_WORKER = `const LOCALE_COOKIE = 'SBD_LOCALE';
const STATIC_ASSET_EXT =
  /\\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|txt|xml|woff2?|ttf|eot|json|webmanifest)$/i;

function getCookie(cookieHeader, name) {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function detectLocale(acceptLang) {
  if (!acceptLang) return 'en';
  const parsed = acceptLang
    .split(',')
    .map((entry) => {
      const [rawTag, ...params] = entry.trim().split(';');
      const lang = rawTag.trim().toLowerCase().split('-')[0];
      let q = 1;
      for (const p of params) {
        const m = p.trim().match(/^q=([0-9.]+)$/i);
        if (m) {
          const n = Number.parseFloat(m[1]);
          if (!Number.isNaN(n)) q = n;
        }
      }
      return { lang, q };
    })
    .filter((i) => i.lang && i.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const item of parsed) {
    if (item.lang === 'ar') return 'ar';
    if (item.lang === 'en') return 'en';
  }
  return 'en';
}

function renderNotFoundHtml(locale) {
  const isAr = locale === 'ar';
  const title = isAr
    ? 'الصفحة غير موجودة | مشتري الخردة بالدمام'
    : 'Page Not Found | Scrap Buyer Dammam';
  const heading = isAr ? 'الصفحة غير موجودة' : 'Page Not Found';
  const body = isAr
    ? 'الصفحة التي تبحث عنها غير متوفرة أو ربما تم نقلها. يمكنك العودة إلى الصفحة الرئيسية أو التواصل معنا عبر واتساب.'
    : 'The page you are looking for does not exist or may have been moved. Return to the homepage or contact Scrap Buyer Dammam directly.';
  const backHome = isAr ? 'العودة للرئيسية' : 'Back to Home';
  const contact = isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp';
  const waText = encodeURIComponent(
    isAr
      ? 'السلام عليكم مشتري الخردة بالدمام، أرغب في الاستفسار عن بيع خردة معادن ومعرفة السعر المتاح.'
      : 'Hello Scrap Buyer Dammam, I would like to inquire about selling scrap metal and request a quote.'
  );

  return \`<!DOCTYPE html>
<html lang="\${isAr ? 'ar' : 'en'}" dir="\${isAr ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>\${title}</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#F7F8F5;color:#14251F;font-family:system-ui,-apple-system,sans-serif;padding:24px;box-sizing:border-box}
    main{max-width:520px;text-align:center;background:#fff;border:1px solid #DFE7E2;border-radius:14px;padding:40px 28px}
    .code{margin:0;font-size:56px;font-weight:800;color:#C2410C;font-family:ui-monospace,monospace;line-height:1}
    h1{margin:16px 0 0;font-size:28px;color:#101C19}
    p{margin:14px 0 0;font-size:16px;line-height:1.65;color:#52635D}
    .actions{margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
    a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:10px;font-weight:700;font-size:14px;text-decoration:none}
    .primary{background:#0B3D32;color:#fff}
    .accent{background:#F97316;color:#101C19}
  </style>
</head>
<body>
  <main>
    <p class="code">404</p>
    <h1>\${heading}</h1>
    <p>\${body}</p>
    <div class="actions">
      <a class="primary" href="/\${locale}">\${backHome}</a>
      <a class="accent" href="https://wa.me/966557615090?text=\${waText}" target="_blank" rel="noopener noreferrer">\${contact}</a>
    </div>
  </main>
</body>
</html>\`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (
      pathname.startsWith('/_next/') ||
      pathname.startsWith('/images/') ||
      pathname.startsWith('/brand/') ||
      pathname === '/sitemap.xml' ||
      pathname === '/robots.txt' ||
      pathname === '/icon.svg' ||
      STATIC_ASSET_EXT.test(pathname)
    ) {
      return env.ASSETS.fetch(request);
    }

    const segments = pathname.split('/').filter(Boolean);
    const first = segments[0];

    if (first !== 'en' && first !== 'ar') {
      const cookieLocale = getCookie(request.headers.get('cookie'), LOCALE_COOKIE);
      const targetLocale =
        cookieLocale === 'en' || cookieLocale === 'ar'
          ? cookieLocale
          : detectLocale(request.headers.get('accept-language'));
      const redirectPath =
        pathname === '/' ? \`/\${targetLocale}\` : \`/\${targetLocale}\${pathname}\`;
      const targetUrl = new URL(redirectPath + url.search, url.origin);
      return Response.redirect(targetUrl.toString(), 307);
    }

    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status === 404) {
      return new Response(renderNotFoundHtml(first), {
        status: 404,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'x-robots-tag': 'noindex, nofollow',
        },
      });
    }

    const currentCookie = getCookie(request.headers.get('cookie'), LOCALE_COOKIE);
    if (currentCookie !== first) {
      const headers = new Headers(assetResponse.headers);
      headers.append(
        'Set-Cookie',
        \`\${LOCALE_COOKIE}=\${first}; Path=/; Max-Age=31536000; SameSite=Lax\`
      );
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
};
`;

fs.rmSync(stashDir, { recursive: true, force: true });
fs.mkdirSync(stashDir, { recursive: true });

const moved = [];

try {
  for (const item of dynamicEntries) {
    if (fs.existsSync(item.src)) {
      fs.renameSync(item.src, item.dst);
      moved.push(item);
    }
  }

  fs.rmSync(path.join(rootDir, '.next'), { recursive: true, force: true });
  fs.rmSync(outDir, { recursive: true, force: true });

  const env = {
    ...process.env,
    STATIC_EXPORT: 'true',
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || 'https://scrap-buyer-dammam.pages.dev',
  };

  execSync('npx next build', {
    cwd: rootDir,
    stdio: 'inherit',
    env,
  });

  fs.writeFileSync(path.join(outDir, '_worker.js'), PAGES_WORKER, 'utf8');
  console.log('\n✓ Static Cloudflare Pages export ready in ./out (with _worker.js)');
} finally {
  for (const item of moved.reverse()) {
    if (fs.existsSync(item.dst)) {
      fs.renameSync(item.dst, item.src);
    }
  }
  fs.rmSync(stashDir, { recursive: true, force: true });
}
