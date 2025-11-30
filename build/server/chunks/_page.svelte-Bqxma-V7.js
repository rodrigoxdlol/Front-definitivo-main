import { w as push, J as store_get, U as head, K as attr_class, N as unsubscribe_stores, y as pop } from './index2-DfNFfA2F.js';
import { p as page } from './stores-JSr2dvHl.js';
import { e as escape_html } from './attributes-B0nUXUtT.js';
import './exports-Cv9LZeD1.js';
import './state.svelte-Dt9kC36o.js';

function _page($$payload, $$props) {
  push();
  var $$store_subs;
  let order, amount;
  function formatAmount(val) {
    if (!val) return "";
    const num = parseInt(val);
    return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(num);
  }
  order = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("order");
  amount = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("amount");
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>¡Pago Exitoso! - Tienda</title>`;
  });
  $$payload.out.push(`<section class="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center px-4 py-12 svelte-fmow4z"><div${attr_class("max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in svelte-fmow4z", void 0, { "opacity-0": true, "translate-y-8": true })} style="transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);"><div class="bg-gradient-to-br from-emerald-500 to-green-600 pt-12 pb-8 px-6 text-center relative overflow-hidden svelte-fmow4z"><div class="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 svelte-fmow4z"></div> <div class="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 svelte-fmow4z"></div> <div class="relative svelte-fmow4z"><div class="mx-auto w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce-once svelte-fmow4z"><svg class="w-14 h-14 text-emerald-500 animate-draw-check svelte-fmow4z" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" class="svelte-fmow4z"></path></svg></div> <h1 class="mt-6 text-3xl md:text-4xl font-bold text-white drop-shadow-lg svelte-fmow4z">¡Pago Exitoso! 🎉</h1> <p class="mt-3 text-emerald-50 text-lg svelte-fmow4z">Tu pago fue procesado correctamente</p></div></div> <div class="p-8 md:p-12 space-y-6 svelte-fmow4z"><div class="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 space-y-4 border border-gray-100 svelte-fmow4z">`);
  if (order) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex justify-between items-center pb-4 border-b border-gray-200 svelte-fmow4z"><span class="text-sm font-medium text-gray-600 svelte-fmow4z">Número de Orden</span> <span class="text-lg font-bold text-gray-900 font-mono svelte-fmow4z">#${escape_html(order)}</span></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> `);
  if (amount) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="flex justify-between items-center svelte-fmow4z"><span class="text-sm font-medium text-gray-600 svelte-fmow4z">Monto Pagado</span> <span class="text-2xl font-bold text-emerald-600 svelte-fmow4z">${escape_html(formatAmount(amount))}</span></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="pt-4 border-t border-gray-200 svelte-fmow4z"><div class="flex items-start gap-3 text-sm text-gray-600 svelte-fmow4z"><svg class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 svelte-fmow4z" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" class="svelte-fmow4z"></path></svg> <p class="svelte-fmow4z">Recibirás un correo electrónico con los detalles de tu pedido y el comprobante de pago.</p></div></div></div> <div class="flex flex-col sm:flex-row gap-4 pt-4 svelte-fmow4z"><a href="/mi-cuenta/pedidos" class="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center svelte-fmow4z">Ver mis pedidos</a> <a href="/" class="flex-1 px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 text-center svelte-fmow4z">Volver a la tienda</a></div></div></div></section>`);
  if ($$store_subs) unsubscribe_stores($$store_subs);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-Bqxma-V7.js.map
