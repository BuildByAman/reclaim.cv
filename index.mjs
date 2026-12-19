import associations from "./public/.well-known/assetlinks.json" with { type: "json" };

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/assetlinks.json") {
      return Response.json(associations);
    }
    if (url.hostname === "join.reclaim.cv") {
      if (/^\/[A-Za-z0-9_-]{1,64}\/?$/.test(url.pathname)) {
        return Response.redirect("https://play.google.com/store/apps/details?id=ai.reclaim", 302);
      }
      return new Response(null, { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
};
