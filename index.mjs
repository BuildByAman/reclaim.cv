import associations from "./public/.well-known/assetlinks.json" with { type: "json" };

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=ai.reclaim";

function renderInviteHtml(groupId) {
  const safeId = encodeURIComponent(groupId);
  const intentUrl =
    `intent://groups/${safeId}#Intent;scheme=reclaim;package=ai.reclaim;` +
    `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Join Focus Group on Reclaim</title>
  <meta property="og:title" content="Join me on Reclaim Focus Groups">
  <meta property="og:description" content="Study together, stay accountable, and block distractions with Reclaim.">
  <meta property="og:image" content="https://reclaim.cv/og-reclaim.jpg">
  <meta property="og:type" content="website">
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0b0c0e;
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 24px;
      box-sizing: border-box;
    }
    .card {
      width: 100%;
      max-width: 360px;
      background: #141615;
      border: 1px solid #242824;
      border-radius: 24px;
      padding: 28px 24px;
      text-align: center;
    }
    h1 { font-size: 20px; margin: 0 0 8px; }
    p { font-size: 14px; color: #9ea59e; margin: 0 0 22px; line-height: 1.45; }
    .btn {
      display: block;
      width: 100%;
      padding: 14px 16px;
      border-radius: 999px;
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
      box-sizing: border-box;
      margin-bottom: 10px;
    }
    .primary { background: #7ae548; color: #0b0c0e; }
    .secondary { background: #1e221e; color: #ffffff; border: 1px solid #2e342e; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Opening Reclaim...</h1>
    <p>Join this focus group in the Reclaim app. If it doesn't open automatically, tap below.</p>
    <a class="btn primary" href="${intentUrl}">Open in Reclaim</a>
    <a class="btn secondary" href="${PLAY_STORE_URL}">Get Reclaim on Google Play</a>
  </div>
  <script>
    window.location.replace(${JSON.stringify(intentUrl)});
  </script>
</body>
</html>`;
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/assetlinks.json") {
      return Response.json(associations);
    }
    if (url.hostname === "join.reclaim.cv") {
      const m = url.pathname.match(/^\/([A-Za-z0-9_-]{1,64})\/?$/);
      if (m) {
        return new Response(renderInviteHtml(m[1]), {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      }
      return new Response(null, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
};
