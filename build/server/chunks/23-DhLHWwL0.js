import { f as fail, r as redirect } from './index-BnYI1yoS.js';

const API = "http://localhost:8000";
const actions = {
  default: async ({ request, cookies, fetch }) => {
    const fd = await request.formData();
    const username = String(fd.get("username") ?? "");
    const password = String(fd.get("password") ?? "");
    const r = await fetch(`${API}/api/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    if (!r.ok) {
      return fail(400, { error: "Credenciales inválidas." });
    }
    const { access, refresh } = await r.json();
    cookies.set("jwt", access, { path: "/", httpOnly: true, sameSite: "lax", secure: false, maxAge: 60 * 60 });
    cookies.set("rt", refresh, { path: "/", httpOnly: true, sameSite: "lax", secure: false, maxAge: 60 * 60 * 24 * 7 });
    throw redirect(303, "/admin");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions
});

const index = 23;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BRFTOlfj.js')).default;
const server_id = "src/routes/login/+page.server.ts";
const imports = ["_app/immutable/nodes/23.sMQ58WRT.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/B3zkFAmb.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/DhQfV7hu.js","_app/immutable/chunks/Cj0CflHo.js","_app/immutable/chunks/CdEA5IGF.js","_app/immutable/chunks/03THR6ZU.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/chunks/BimF9VTN.js","_app/immutable/chunks/BrZu7zdc.js","_app/immutable/chunks/4ta2nFiH.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/CYgJF_JY.js","_app/immutable/chunks/BvdPqPT1.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=23-DhLHWwL0.js.map
