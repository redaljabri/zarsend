// وسيط ZAR Send على Cloudflare Workers
// يمرّر اتصال التطبيق إلى سيرفرات تليغرام (الاتصال مشفّر من التطبيق إلى تليغرام، والوسيط لا يقرأ شيئًا)
const ALLOWED_ORIGIN = "https://redaljabri.github.io";
const DC = /^\/(pluto|venus|aurora|vesta|flora)(-1)?\/(apiws(?:_test)?)$/;

export default {
  async fetch(req) {
    const u = new URL(req.url);
    const m = u.pathname.match(DC);
    if (!m) return new Response("ZAR Send relay: OK", { status: 200 });
    const origin = req.headers.get("Origin") || "";
    if (origin !== ALLOWED_ORIGIN) return new Response("forbidden", { status: 403 });
    if ((req.headers.get("Upgrade") || "").toLowerCase() !== "websocket") return new Response("expected websocket", { status: 426 });
    return fetch(`https://${m[1]}${m[2] || ""}.web.telegram.org/${m[3]}`, req);
  },
};
