export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    // Permanent 301 redirect from phonetic twin (salisharc.com) and www hosts -> https://salishark.com
    if (
      host === "salisharc.com" ||
      host === "www.salisharc.com" ||
      host === "www.salishark.com"
    ) {
      const target = `https://salishark.com${url.pathname}${url.search}`;
      return Response.redirect(target, 301);
    }

    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set("X-Frame-Options", "DENY");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  },
};
