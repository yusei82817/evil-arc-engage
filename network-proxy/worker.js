// EAE Network Relay - Cloudflare Worker
// Deploy as a Worker. Configure APP_ORIGIN and ALLOWED_HOSTS environment variables.
// ALLOWED_HOSTS is a comma-separated exact hostname allowlist.
function cors(origin, allowed) {
  return origin === allowed ? {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Expose-Headers": "X-EAE-Redirect",
    "Vary": "Origin"
  } : {};
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.APP_ORIGIN || "";
    const headers = cors(origin, allowedOrigin);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: origin === allowedOrigin ? 204 : 403, headers });
    }
    if (origin !== allowedOrigin) return new Response("Origin denied", { status: 403 });
    if (request.method !== "GET") return new Response("GET only", { status: 405, headers });
    const incoming = new URL(request.url);
    const targetValue = incoming.searchParams.get("url");
    if (!targetValue) return new Response("Missing url", { status: 400, headers });
    let target;
    try { target = new URL(targetValue); } catch { return new Response("Invalid URL", { status: 400, headers }); }
    if (!["http:", "https:"].includes(target.protocol) || target.username || target.password)
      return new Response("Unsupported target", { status: 400, headers });
    const allowedHosts = (env.ALLOWED_HOSTS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    if (!allowedHosts.includes(target.hostname.toLowerCase()))
      return new Response("Target host is not allowlisted", { status: 403, headers });
    const upstream = await fetch(target.href, {
      method: "GET",
      redirect: "manual",
      headers: { "Accept": "text/html,application/xhtml+xml,text/css,text/plain,*/*;q=0.5" }
    });
    if ([301,302,303,307,308].includes(upstream.status)) {
      const location = upstream.headers.get("Location");
      if (!location) return new Response("Invalid redirect", { status: 502, headers });
      const next = new URL(location, target);
      if (!allowedHosts.includes(next.hostname.toLowerCase()))
        return new Response("Redirect host is not allowlisted", { status: 403, headers });
      return new Response(null, { status: 409, headers: { ...headers, "X-EAE-Redirect": next.href } });
    }
    const type = upstream.headers.get("Content-Type") || "application/octet-stream";
    if (!/(text\/html|application\/xhtml\+xml|text\/css|text\/plain)/i.test(type))
      return new Response("Unsupported content type", { status: 415, headers });
    const body = await upstream.arrayBuffer();
    if (body.byteLength > 2 * 1024 * 1024) return new Response("Response too large", { status: 413, headers });
    return new Response(body, { status: upstream.status, headers: {
      ...headers, "Content-Type": type, "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }});
  }
};