import { p as public_env } from './shared-server-i79vVjEm.js';

async function load({ fetch }) {
  try {
    const res = await fetch(`${public_env.PUBLIC_API_BASE}/auth/me/`, {
      credentials: "include"
    });
    if (res.ok) {
      const me = await res.json();
      return { authed: true, me };
    }
  } catch {
  }
  return { authed: false };
}

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 0;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-DFQFbwxv.js')).default;
const server_id = "src/routes/+layout.server.ts";
const imports = ["_app/immutable/nodes/0.BNM0nh1q.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/B3zkFAmb.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/DhQfV7hu.js","_app/immutable/chunks/yDWhbSV8.js","_app/immutable/chunks/CdEA5IGF.js","_app/immutable/chunks/03THR6ZU.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/chunks/BGZsIPDl.js","_app/immutable/chunks/4ta2nFiH.js","_app/immutable/chunks/CYgJF_JY.js","_app/immutable/chunks/BimF9VTN.js","_app/immutable/chunks/BrZu7zdc.js","_app/immutable/chunks/BBKILAXC.js","_app/immutable/chunks/C-oRwELB.js","_app/immutable/chunks/DeS9DPnC.js","_app/immutable/chunks/BvdPqPT1.js","_app/immutable/chunks/BsmF8KdZ.js"];
const stylesheets = ["_app/immutable/assets/0.Vi_GUyQH.css"];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=0-DrLJTxpL.js.map
