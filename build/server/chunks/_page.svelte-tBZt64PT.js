import { w as push, S as maybe_selected, O as ensure_array_like, y as pop } from './index2-DfNFfA2F.js';
import { b as attr, e as escape_html } from './attributes-B0nUXUtT.js';

function _page($$payload, $$props) {
  push();
  let countPending, countAnswered, countClosed, totalCount, filteredItems, resetKey;
  let items = [];
  let filter = "pending";
  let search = "";
  const PAGE_SIZE = 10;
  let currentPage = 1;
  countPending = items.filter((i) => i.status === "pending").length;
  countAnswered = items.filter((i) => i.status === "answered").length;
  countClosed = items.filter((i) => i.status === "closed").length;
  totalCount = items.length;
  filteredItems = items.filter((i) => {
    if (i.status !== filter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return i.name.toLowerCase().includes(q) || i.email.toLowerCase().includes(q) || (i.subject || "").toLowerCase().includes(q) || (i.message || "").toLowerCase().includes(q);
  });
  Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  resetKey = `${filter}-${search}-${filteredItems.length}`;
  if (resetKey) {
    currentPage = 1;
  }
  filteredItems.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  $$payload.out.push(`<main class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-rose-50/30 to-pink-50/20"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/20 via-transparent to-transparent"></div> <section class="max-w-6xl mx-auto px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-rose-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-rose-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-400"></span></span> Gestión de Contactos</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Reclamos y Opiniones</h1> <p class="text-sm text-slate-300 max-w-2xl">Gestiona los mensajes enviados desde el formulario de contacto y responde a tus clientes de forma eficiente.</p></div> <div class="flex flex-col sm:flex-row gap-3"><div class="flex items-center gap-2"><label class="text-xs font-medium text-slate-300">Filtrar:</label> <select class="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-slate-900 text-sm px-4 py-2 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition-all">`);
  $$payload.select_value = // === Guardar respuesta ===
  // actualizar lista
  // si ya no calza con el filtro actual, cerramos el panel
  filter;
  $$payload.out.push(`<option value="pending"${maybe_selected($$payload, "pending")}>Pendientes</option><option value="answered"${maybe_selected($$payload, "answered")}>Respondidos</option><option value="closed"${maybe_selected($$payload, "closed")}>Cerrados</option><option value="all"${maybe_selected($$payload, "all")}>Todos</option>`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></div> <div class="relative"><input type="search" placeholder="Buscar mensajes..."${attr("value", search)} class="w-full sm:w-64 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-slate-300 pl-10 pr-4 py-2 text-sm ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition-all"/> <span class="absolute left-3 top-2.5 text-slate-300"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="2"></circle><path d="m16 16 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg></span></div></div></div></header> <div class="grid grid-cols-2 md:grid-cols-4 gap-4"><div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 mb-3 shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path></svg></div> <p class="text-xs font-medium text-slate-600 mb-1">Pendientes</p> <p class="text-2xl font-bold text-slate-900">${escape_html(countPending)}</p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-emerald-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-3 shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg></div> <p class="text-xs font-medium text-slate-600 mb-1">Respondidos</p> <p class="text-2xl font-bold text-slate-900">${escape_html(countAnswered)}</p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 mb-3 shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg></div> <p class="text-xs font-medium text-slate-600 mb-1">Cerrados</p> <p class="text-2xl font-bold text-slate-900">${escape_html(countClosed)}</p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-rose-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-rose-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 mb-3 shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path></svg></div> <p class="text-xs font-medium text-slate-600 mb-1">Total</p> <p class="text-2xl font-bold text-slate-900">${escape_html(totalCount)}</p></div></div></div> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="grid lg:grid-cols-5 gap-6 items-start"><div class="lg:col-span-3 relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-900/5 flex flex-col"><div class="px-6 py-4 border-b border-slate-200/50 flex items-center justify-between bg-gradient-to-r from-slate-50/50 to-transparent"><h2 class="text-base font-bold text-slate-900">Mensajes de Contacto</h2> `);
  {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<span class="text-xs text-slate-400">Cargando…</span>`);
  }
  $$payload.out.push(`<!--]--></div> <div class="overflow-x-auto max-h-[520px]"><table class="min-w-full text-xs md:text-sm"><thead class="bg-slate-50 border-b border-slate-100 sticky top-0 z-10"><tr class="text-left text-[11px] md:text-xs text-slate-500 uppercase tracking-wide"><th class="px-3 py-2">Nombre</th><th class="px-3 py-2">Email</th><th class="px-3 py-2">Asunto</th><th class="px-3 py-2">Fecha</th><th class="px-3 py-2">Estado</th><th class="px-3 py-2"></th></tr></thead><tbody>`);
  {
    $$payload.out.push("<!--[-->");
    const each_array = ensure_array_like(Array(5));
    $$payload.out.push(`<!--[-->`);
    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
      each_array[i];
      $$payload.out.push(`<tr class="border-b border-slate-100"><td class="px-3 py-3" colspan="6"><div class="animate-pulse h-3 rounded bg-slate-100 max-w-[80%] mb-2"></div> <div class="animate-pulse h-3 rounded bg-slate-100 max-w-[40%]"></div></td></tr>`);
    }
    $$payload.out.push(`<!--]-->`);
  }
  $$payload.out.push(`<!--]--></tbody></table></div> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <div class="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-rose-50/20 to-white backdrop-blur-xl shadow-xl shadow-slate-900/5 p-6">`);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<div class="h-full flex flex-col items-center justify-center text-center py-16"><div class="rounded-full bg-gradient-to-br from-rose-100 to-pink-100 p-6 mb-4"><svg class="h-12 w-12 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div> <p class="text-base font-semibold text-slate-700 mb-2">Selecciona un mensaje</p> <p class="text-sm text-slate-500 max-w-xs">Haz clic en cualquier mensaje de la tabla para ver los detalles y responder al cliente.</p></div>`);
  }
  $$payload.out.push(`<!--]--></div></div></section></main>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-tBZt64PT.js.map
