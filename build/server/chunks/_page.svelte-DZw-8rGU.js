import { w as push, J as store_get, U as head, K as attr_class, N as unsubscribe_stores, y as pop } from './index2-DfNFfA2F.js';
import { p as page } from './stores-JSr2dvHl.js';
import { e as escape_html } from './attributes-B0nUXUtT.js';
import './exports-Cv9LZeD1.js';
import './state.svelte-Dt9kC36o.js';

function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let order;
  order = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("order");
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>Pago No Completado - Tienda</title>`;
  });
  $$payload.out.push(`<section class="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 flex items-center justify-center px-4 py-12 svelte-3gvf0m"><div${attr_class("max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in svelte-3gvf0m", void 0, { "opacity-0": true, "translate-y-8": true })} style="transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);"><div class="bg-gradient-to-br from-red-500 to-rose-600 pt-12 pb-8 px-6 text-center relative overflow-hidden svelte-3gvf0m"><div class="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 svelte-3gvf0m"></div> <div class="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 svelte-3gvf0m"></div> <div class="relative svelte-3gvf0m"><div class="mx-auto w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl animate-shake svelte-3gvf0m"><svg class="w-14 h-14 text-red-500 animate-draw-x svelte-3gvf0m" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" class="svelte-3gvf0m"></path></svg></div> <h1 class="mt-6 text-3xl md:text-4xl font-bold text-white drop-shadow-lg svelte-3gvf0m">Pago No Completado</h1> <p class="mt-3 text-red-50 text-lg svelte-3gvf0m">Tu pago fue rechazado, cancelado o ocurrió un error</p></div></div> <div class="p-8 md:p-12 space-y-6 svelte-3gvf0m"><div class="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 space-y-4 border border-gray-100 svelte-3gvf0m">`);
  if (order) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex justify-between items-center pb-4 border-b border-gray-200 svelte-3gvf0m"><span class="text-sm font-medium text-gray-600 svelte-3gvf0m">Número de Orden</span> <span class="text-lg font-bold text-gray-900 font-mono svelte-3gvf0m">#${escape_html(order)}</span></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="pt-4 border-t border-gray-200 space-y-4 svelte-3gvf0m"><div class="flex items-start gap-3 text-sm text-gray-600 svelte-3gvf0m"><svg class="w-5 h-5 text-amber-500 shrink-0 mt-0.5 svelte-3gvf0m" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" class="svelte-3gvf0m"></path></svg> <p class="svelte-3gvf0m">El pago no pudo ser procesado. Esto puede deberse a fondos insuficientes, datos incorrectos o problemas con tu método de pago.</p></div> <div class="flex items-start gap-3 text-sm text-gray-600 svelte-3gvf0m"><svg class="w-5 h-5 text-blue-500 shrink-0 mt-0.5 svelte-3gvf0m" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" class="svelte-3gvf0m"></path></svg> <p class="svelte-3gvf0m">No te preocupes, no se realizó ningún cargo. Puedes intentar nuevamente con otro método de pago.</p></div></div></div> <div class="flex flex-col sm:flex-row gap-4 pt-4 svelte-3gvf0m"><a href="/productos" class="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center svelte-3gvf0m">Volver a catalogo de productos</a> <a href="/" class="flex-1 px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300 text-center svelte-3gvf0m">Volver a la página principal</a></div> <div class="text-center pt-4 svelte-3gvf0m"><a href="/contacto" class="text-sm text-gray-500 hover:text-gray-700 underline svelte-3gvf0m">¿Necesitas ayuda? Contacta con soporte</a></div></div></div></section>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-DZw-8rGU.js.map
