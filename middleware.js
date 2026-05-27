export default function middleware(req) {
  const auth = req.headers.get("authorization") || "";
  const [, b64] = auth.split(" ");
  if (b64) {
    const [, pass] = atob(b64).split(":");
    if (pass === process.env.SITE_PASSWORD) return;
  }
  return new Response("Auth required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Slides"' },
  });
}
