

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/_page.svelte.js')).default;
export const universal = {
  "ssr": false
};
export const universal_id = "src/routes/admin/+page.ts";
export const imports = ["_app/immutable/nodes/4.DRsg49Zm.js","_app/immutable/chunks/KjYeVjkE.js","_app/immutable/chunks/CYgJF_JY.js","_app/immutable/chunks/BrZu7zdc.js","_app/immutable/chunks/DsnmJJEf.js","_app/immutable/chunks/B3zkFAmb.js","_app/immutable/chunks/CEBpE9FE.js","_app/immutable/chunks/CrW73xgk.js","_app/immutable/chunks/CI1DH21b.js","_app/immutable/chunks/BJ06YMDH.js","_app/immutable/chunks/BJ_WrDLR.js","_app/immutable/chunks/03THR6ZU.js","_app/immutable/chunks/DOTZd19n.js","_app/immutable/chunks/Boi7Wdt2.js","_app/immutable/chunks/BimF9VTN.js","_app/immutable/chunks/BsmF8KdZ.js"];
export const stylesheets = [];
export const fonts = [];
