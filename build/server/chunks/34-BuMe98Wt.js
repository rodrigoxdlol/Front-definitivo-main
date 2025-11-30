import { g as getProduct } from './api-JMgJ3gI1.js';
import { e as error } from './index-BnYI1yoS.js';

const load = async ({ params }) => {
  try {
    const product = await getProduct(params.slug);
    return { product };
  } catch (e) {
    throw error(404, "Producto no encontrado");
  }
};

var _page_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 34;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-DkJW11ga.js')).default;
const universal_id = "src/routes/productos/[slug]/+page.ts";
const imports = ["_app/immutable/nodes/34.ljqVN_fA.js","_app/immutable/chunks/BrZu7zdc.js","_app/immutable/chunks/KjYeVjkE.js","_app/immutable/chunks/CYgJF_JY.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/B3zkFAmb.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/BBKILAXC.js","_app/immutable/chunks/DhQfV7hu.js","_app/immutable/chunks/yDWhbSV8.js","_app/immutable/chunks/03THR6ZU.js","_app/immutable/chunks/C1WotTb9.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/chunks/DeS9DPnC.js","_app/immutable/chunks/Doi68pCf.js","_app/immutable/chunks/Cj0CflHo.js","_app/immutable/chunks/CbgL0qQ4.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _page_ts as universal, universal_id };
//# sourceMappingURL=34-BuMe98Wt.js.map
