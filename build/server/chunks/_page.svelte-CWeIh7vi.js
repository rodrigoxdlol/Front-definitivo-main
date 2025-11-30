import { w as push, S as maybe_selected, O as ensure_array_like, K as attr_class, y as pop } from './index2-DfNFfA2F.js';
import { A as API } from './api-JMgJ3gI1.js';
import './toast-B6tNPUnF.js';
import { e as escape_html, b as attr } from './attributes-B0nUXUtT.js';
import './index-a8WBtHam.js';

function _page($$payload, $$props) {
  push();
  const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format;
  const CSV_URL = `${API}/api/admin/orders/export-csv/`;
  let orders = [];
  let count = 0;
  let statusFilter = "all";
  let emailFilter = "";
  let dateFrom = "";
  let dateTo = "";
  let stats = { by_status: [], by_category: [], top_products: [] };
  function buildCsvUrl() {
    const params = new URLSearchParams();
    if (emailFilter.trim()) params.set("email", emailFilter.trim());
    const qs = params.toString();
    return qs ? `${CSV_URL}?${qs}` : CSV_URL;
  }
  function statusBadgeClass(status) {
    if (status === "paid") return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    if (status === "pending") return "bg-amber-50 text-amber-700 ring-amber-200";
    if (status === "in_production") return "bg-sky-50 text-sky-700 ring-sky-200";
    if (status === "ready") return "bg-indigo-50 text-indigo-700 ring-indigo-200";
    if (status === "delivered") return "bg-slate-900/90 text-white ring-slate-300";
    if (status === "cancelled") return "bg-rose-50 text-rose-700 ring-rose-200";
    return "bg-slate-50 text-slate-600 ring-slate-200";
  }
  function statusLabel(status) {
    if (status === "paid") return "Pagada";
    if (status === "pending") return "Pendiente";
    if (status === "in_production") return "En producción";
    if (status === "ready") return "Lista para retiro";
    if (status === "delivered") return "Entregada";
    if (status === "cancelled") return "Cancelada";
    return status;
  }
  $$payload.out.push(`<div class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-slate-100/30 to-slate-50"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-200/20 via-transparent to-transparent"></div> <div class="mx-auto max-w-7xl px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-slate-400"></span></span> Gestión de Órdenes</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Panel de Órdenes</h1> <p class="text-sm text-slate-300 max-w-2xl">Revisa pedidos, cambia estados y ve el detalle de cada compra.</p></div> <div class="flex flex-wrap items-center gap-3"><div class="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-2 text-sm ring-1 ring-white/20"><span class="h-2 w-2 rounded-full bg-emerald-400"></span> <span class="font-semibold text-white">${escape_html(orders.length)}</span> <span class="text-slate-300">mostradas</span></div> <div class="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-2 text-sm ring-1 ring-white/20"><span class="font-semibold text-white">${escape_html(count)}</span> <span class="text-slate-300">total</span></div></div></div></header> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5"><div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-slate-100/30 to-transparent rounded-full blur-3xl pointer-events-none"></div> <div class="relative space-y-4"><div class="flex flex-wrap gap-3 items-end"><label class="flex-1 min-w-[200px]"><span class="block text-sm font-semibold text-slate-700 mb-2">Buscar por email</span> <input type="search" placeholder="cliente@correo.com"${attr("value", emailFilter)} class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500 focus:shadow-md"/></label> <label><span class="block text-sm font-semibold text-slate-700 mb-2">Estado</span> <select class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500">`);
  $$payload.select_value = statusFilter;
  $$payload.out.push(`<option value="all"${maybe_selected($$payload, "all")}>Todos</option><option value="pending"${maybe_selected($$payload, "pending")}>Pendiente</option><option value="paid"${maybe_selected($$payload, "paid")}>Pagada</option><option value="in_production"${maybe_selected($$payload, "in_production")}>En producción</option><option value="ready"${maybe_selected($$payload, "ready")}>Lista para retiro</option><option value="delivered"${maybe_selected($$payload, "delivered")}>Entregada</option><option value="cancelled"${maybe_selected($$payload, "cancelled")}>Cancelada</option>`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label> <label><span class="block text-sm font-semibold text-slate-700 mb-2">Desde</span> <input type="date"${attr("value", dateFrom)} class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500"/></label> <label><span class="block text-sm font-semibold text-slate-700 mb-2">Hasta</span> <input type="date"${attr("value", dateTo)} class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500"/></label> <div class="ml-auto flex items-center gap-2"><a${attr("href", buildCsvUrl())} class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-600/40 hover:scale-[1.02] active:scale-[.98] transition-all duration-200"><div class="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity"></div> <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg> <span class="relative">Exportar CSV</span></a> <button type="button" class="rounded-2xl px-4 py-2.5 text-sm font-medium ring-2 ring-slate-200 bg-white hover:bg-slate-50 shadow-sm transition-all hover:shadow-md">Limpiar</button> <button type="button" class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40 hover:scale-[1.02] active:scale-[.98] transition-all duration-200"><div class="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"></div> <span class="relative">Aplicar</span></button></div></div> <div class="border-t border-slate-200 pt-4 mt-4"><header class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500"><span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1"><span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span> ${escape_html(count)} orden${escape_html("es")} totales</span> <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> ${escape_html(orders.filter((o) => o.status === "paid").length)} pagadas en esta página</span></div> `);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="flex flex-wrap items-center gap-3 text-xs text-slate-500"><span class="inline-flex items-center gap-1"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> ${escape_html(stats.by_status.length)} estados</span> <span class="inline-flex items-center gap-1"><span class="h-1.5 w-1.5 rounded-full bg-sky-500"></span> ${escape_html(stats.by_category.length)} categorías</span> <span class="inline-flex items-center gap-1"><span class="h-1.5 w-1.5 rounded-full bg-violet-500"></span> ${escape_html(stats.top_products.length)} productos destacados</span></div>`);
  }
  $$payload.out.push(`<!--]--></header></div></div></div> <div class="grid gap-6 lg:grid-cols-3"><div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5"><h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2"><div class="h-8 w-8 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-600/30"><svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg></div> Ventas por estado</h3> `);
  if (stats.by_status && stats.by_status.length) {
    $$payload.out.push("<!--[-->");
    const each_array = ensure_array_like(stats.by_status);
    $$payload.out.push(`<table class="w-full text-xs"><tbody><!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let s = each_array[$$index];
      $$payload.out.push(`<tr class="border-b last:border-0 border-slate-100"><td class="py-1.5 pr-2"><span${attr_class(`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1 ${statusBadgeClass(s.status)}`)}><span class="h-1.5 w-1.5 rounded-full bg-current/80"></span> ${escape_html(statusLabel(s.status))}</span></td><td class="py-1.5 text-right text-slate-700">${escape_html(s.count)}</td><td class="py-1.5 text-right text-slate-700">${escape_html(clp(Number(s.total || 0)))}</td></tr>`);
    }
    $$payload.out.push(`<!--]--></tbody></table>`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<p class="text-xs text-slate-500">Aún no hay datos de estados.</p>`);
  }
  $$payload.out.push(`<!--]--></div> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5"><h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2"><div class="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-600/30"><svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path></svg></div> Ventas por categoría</h3> `);
  if (stats.by_category && stats.by_category.length) {
    $$payload.out.push("<!--[-->");
    const each_array_1 = ensure_array_like(stats.by_category);
    $$payload.out.push(`<div class="space-y-2"><!--[-->`);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let c = each_array_1[$$index_1];
      $$payload.out.push(`<div class="flex items-center justify-between gap-2 text-xs"><div class="flex-1 min-w-0"><p class="truncate text-slate-700">${escape_html(c.category || "Sin categoría")}</p></div> <div class="text-right text-slate-700">${escape_html(clp(Number(c.total || 0)))}</div></div>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<p class="text-xs text-slate-500">No hay ventas agrupadas por categoría todavía.</p>`);
  }
  $$payload.out.push(`<!--]--></div> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5"><h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2"><div class="h-8 w-8 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-600/30"><svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path></svg></div> Productos más vendidos</h3> `);
  if (stats.top_products && stats.top_products.length) {
    $$payload.out.push("<!--[-->");
    const each_array_2 = ensure_array_like(stats.top_products);
    $$payload.out.push(`<div class="space-y-2 text-xs"><!--[-->`);
    for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
      let p = each_array_2[idx];
      $$payload.out.push(`<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><span class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-700">${escape_html(idx + 1)}</span> <div class="min-w-0"><p class="truncate text-slate-700">${escape_html(p.product || "Producto")}</p> <p class="text-[11px] text-slate-500">${escape_html(p.qty)} unidad(es)</p></div></div> <div class="text-right text-slate-700">${escape_html(clp(Number(p.total || 0)))}</div></div>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<p class="text-xs text-slate-500">Aún no hay productos con ventas suficientes.</p>`);
  }
  $$payload.out.push(`<!--]--></div></div> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-900/5">`);
  {
    $$payload.out.push("<!--[-->");
    const each_array_3 = ensure_array_like(Array(6));
    $$payload.out.push(`<div class="p-6 space-y-3"><!--[-->`);
    for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
      each_array_3[$$index_3];
      $$payload.out.push(`<div class="h-9 rounded bg-slate-100 animate-pulse"></div>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  }
  $$payload.out.push(`<!--]--></div> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></div>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-CWeIh7vi.js.map
