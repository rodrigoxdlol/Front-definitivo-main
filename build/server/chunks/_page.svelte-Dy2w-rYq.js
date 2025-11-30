import { w as push, O as ensure_array_like, S as maybe_selected, K as attr_class, R as stringify, y as pop } from './index2-DfNFfA2F.js';
import './toast-B6tNPUnF.js';
import { e as escape_html, b as attr } from './attributes-B0nUXUtT.js';
import './index-a8WBtHam.js';

function _page($$payload, $$props) {
  push();
  let items = [];
  let creating = false;
  let busyToggle = /* @__PURE__ */ new Set();
  let busyMain = /* @__PURE__ */ new Set();
  let busyGal = /* @__PURE__ */ new Set();
  let busyDelImg = /* @__PURE__ */ new Set();
  let busyDelProd = /* @__PURE__ */ new Set();
  let busyStock = /* @__PURE__ */ new Set();
  let busyPrice = /* @__PURE__ */ new Set();
  const LOW_STOCK_LIMIT = 5;
  let categories = [];
  let form = {
    name: "",
    slug: "",
    description: "",
    price: 0,
    stock: 0,
    is_active: true,
    category_id: ""
  };
  const money = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" });
  const fmt = (n) => money.format(Number(n ?? 0) || 0);
  let q = "";
  let status = "all";
  let minPrice = null;
  let maxPrice = null;
  let sort = "name";
  let page = 1;
  let perPage = 10;
  let filtered = [];
  let paged = [];
  let total = 0;
  let totalPages = 1;
  {
    const needle = q.trim().toLowerCase();
    filtered = items.filter((p) => {
      if (needle) {
        const hay = `${p.name ?? ""} ${p.slug ?? ""}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    }).sort((a, b) => {
      return String(a.name).localeCompare(String(b.name));
    });
    total = filtered.length;
    totalPages = Math.max(1, Math.ceil(total / perPage));
    if (page > totalPages) page = totalPages;
    const start = (page - 1) * perPage;
    paged = filtered.slice(start, start + perPage);
  }
  const each_array = ensure_array_like(
    // utils busy (Svelte requiere reasignación)
    // crear
    // acciones por producto
    // optimista
    // revertir
    // 🔸 Cambiar stock desde la tarjeta
    // optimista
    // rollback
    // 🔸 Cambiar precio desde la tarjeta
    // optimista
    // rollback
    categories
  );
  const each_array_1 = ensure_array_like(paged);
  $$payload.out.push(`<section class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/20"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-transparent"></div> <div class="mx-auto max-w-7xl px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-amber-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span></span> Panel de Administración</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Gestión de Productos</h1> <p class="text-sm text-slate-300 max-w-2xl">Administra el catálogo completo de Cocinas Appel con control total sobre precios, inventario e imágenes.</p></div> <div class="flex items-center gap-3"><div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20"><div class="text-xs text-slate-300 mb-0.5">Total Productos</div> <div class="text-2xl font-bold text-white">${escape_html(total)}</div></div></div></div></header> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-2xl p-6 shadow-xl shadow-slate-900/5"><div class="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-transparent to-orange-50/30 pointer-events-none"></div> <div class="relative grid gap-4 md:grid-cols-5 md:items-end"><label class="md:col-span-2 group"><span class="block text-xs font-medium text-slate-700 mb-2">Buscar producto</span> <div class="relative"><input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md" placeholder="Nombre o slug…"${attr("value", q)}/> <svg class="absolute right-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-amber-500 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Estado</span> <select class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md hover:border-slate-300">`);
  $$payload.select_value = status;
  $$payload.out.push(`<option value="all"${maybe_selected($$payload, "all")}>Todos</option><option value="active"${maybe_selected($$payload, "active")}>Activos</option><option value="inactive"${maybe_selected($$payload, "inactive")}>Inactivos</option>`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Precio mín.</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md" type="number" min="0"${attr("value", minPrice)}/></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Precio máx.</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md" type="number" min="0"${attr("value", maxPrice)}/></label></div> <div class="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><label class="inline-flex items-center gap-3"><span class="text-xs font-medium text-slate-700">Ordenar por</span> <select class="rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white hover:border-slate-300">`);
  $$payload.select_value = sort;
  $$payload.out.push(`<option value="name"${maybe_selected($$payload, "name")}>Nombre (A–Z)</option><option value="price-asc"${maybe_selected($$payload, "price-asc")}>Precio ↑</option><option value="price-desc"${maybe_selected($$payload, "price-desc")}>Precio ↓</option><option value="stock-desc"${maybe_selected($$payload, "stock-desc")}>Stock ↓</option>`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label> <div class="flex items-center gap-3 self-end sm:self-auto"><span class="text-xs text-slate-600 hidden sm:inline font-medium">${escape_html(total)} resultados</span> <button type="button" class="rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50 hover:shadow active:scale-[.98] transition-all duration-200">Limpiar filtros</button></div></div></div> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5"><div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-100/40 via-orange-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div> <div class="relative flex items-start justify-between gap-4 mb-6"><div><div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-amber-500/30 mb-3"><svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"></path></svg> Nuevo Producto</div> <h2 class="text-xl font-bold text-slate-900">Crear producto</h2> <p class="text-sm text-slate-600 mt-1">Completa la información y sube imágenes para publicar un nuevo producto.</p></div></div> <div class="relative grid gap-4 sm:grid-cols-6"><label class="sm:col-span-2"><span class="block text-xs font-medium text-slate-700 mb-2">Nombre del producto</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md" placeholder="Ej: Cocina Lenga 90cm"${attr("value", form.name)}/></label> <label class="sm:col-span-2"><span class="block text-xs font-medium text-slate-700 mb-2">Slug (URL)</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm font-mono shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md" placeholder="cocina-lenga-90"${attr("value", form.slug)}/></label> <label class="sm:col-span-2"><span class="block text-xs font-medium text-slate-700 mb-2">Categoría</span> <select class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md hover:border-slate-300">`);
  $$payload.select_value = form.category_id;
  $$payload.out.push(`<option value=""${maybe_selected($$payload, "")}>Sin categoría</option><!--[-->`);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let c = each_array[$$index];
    $$payload.out.push(`<option${attr("value", c.id)}${maybe_selected($$payload, c.id)}>${escape_html(c.name)}</option>`);
  }
  $$payload.out.push(`<!--]-->`);
  $$payload.select_value = void 0;
  $$payload.out.push(`</select></label> <label class="sm:col-span-6"><span class="block text-xs font-medium text-slate-700 mb-2">Descripción</span> <textarea class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all resize-none focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md" placeholder="Descripción detallada del producto (opcional)" rows="3">`);
  const $$body = escape_html(form.description);
  if ($$body) {
    $$payload.out.push(`${$$body}`);
  }
  $$payload.out.push(`</textarea></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Precio (CLP)</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md" type="number" min="0" step="100" placeholder="0"${attr("value", form.price)}/></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Stock inicial</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md" type="number" min="0" placeholder="0"${attr("value", form.stock)}/></label></div> <div class="mt-4 flex flex-wrap items-center gap-3"><label class="inline-flex items-center gap-2 select-none text-sm text-slate-700 cursor-pointer"><input type="checkbox"${attr("checked", form.is_active, true)} class="peer sr-only"/> <span class="relative inline-flex h-6 w-11 items-center rounded-full ring-1 ring-slate-300 bg-slate-300 peer-checked:bg-amber-600 peer-checked:ring-amber-500/40 transition-colors duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"><span class="absolute left-1 h-4 w-4 rounded-full bg-white shadow-sm transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] peer-checked:translate-x-5 peer-active:scale-95"></span></span> <span class="ml-1">${escape_html("Activo")}</span></label> <div class="flex flex-wrap items-center gap-2"><span class="text-sm text-slate-700">Imagen principal</span> <label class="relative inline-flex cursor-pointer"><input type="file" accept="image/*" class="sr-only"/> <span class="rounded-xl ring-1 ring-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50 active:scale-[.98]">Seleccionar</span></label> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <div class="ml-auto"><button type="button" class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-600/30 hover:shadow-xl hover:shadow-amber-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"${attr("disabled", creating, true)}><div class="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></div> `);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"></path></svg> <span class="relative">Crear Producto</span>`);
  }
  $$payload.out.push(`<!--]--></button></div></div></div> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
  for (let $$index_3 = 0, $$length = each_array_1.length; $$index_3 < $$length; $$index_3++) {
    let p = each_array_1[$$index_3];
    const each_array_2 = ensure_array_like(categories);
    $$payload.out.push(`<article class="group relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-500 hover:-translate-y-1"><div class="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50 overflow-hidden">`);
    if (p.image) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<img${attr("src", p.image)}${attr("alt", p.name)} class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"/> <div class="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<div class="grid h-full place-items-center"><div class="text-center"><svg class="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> <p class="mt-2 text-xs text-slate-400">Sin imagen</p></div></div>`);
    }
    $$payload.out.push(`<!--]--> <div class="absolute top-3 left-3 flex gap-2">`);
    if (!p.is_active) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<span class="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 ring-1 ring-white/20 shadow-lg"><span class="h-1.5 w-1.5 rounded-full bg-red-400"></span> Inactivo</span>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--> <span class="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium px-3 py-1 ring-1 ring-slate-200/50 shadow-lg"><svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> ${escape_html(p.images?.length || 0)}</span></div> <button type="button" class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium bg-white/90 backdrop-blur-sm text-rose-700 ring-1 ring-rose-200/50 shadow-lg hover:bg-rose-50 hover:ring-rose-300 hover:shadow-xl active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"${attr("disabled", busyDelProd.has(p.id), true)} title="Eliminar producto">`);
    if (busyDelProd.has(p.id)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<svg class="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3"></circle><path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg> <span class="hidden sm:inline">Eliminando…</span>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<svg viewBox="0 0 20 20" class="h-4 w-4" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg> <span class="hidden sm:inline">Eliminar</span>`);
    }
    $$payload.out.push(`<!--]--></button></div> <div class="p-5 space-y-4 bg-gradient-to-b from-white to-slate-50/30"><div class="flex items-start justify-between gap-3"><div class="min-w-0 flex-1"><h3 class="font-semibold text-slate-900 text-base truncate group-hover:text-amber-700 transition-colors">${escape_html(p.name)}</h3> <p class="text-xs text-slate-500 font-mono mt-0.5">/${escape_html(p.slug)}</p></div> <label class="inline-flex flex-col items-end gap-1 cursor-pointer group"><input type="checkbox"${attr("checked", p.is_active, true)} class="peer sr-only"${attr("disabled", busyToggle.has(p.id), true)}/> <div class="relative inline-flex h-6 w-11 items-center rounded-full ring-2 ring-slate-200 bg-slate-300 peer-checked:bg-gradient-to-r peer-checked:from-amber-500 peer-checked:to-orange-500 peer-checked:ring-amber-400/30 transition-all duration-300"><span class="absolute left-0.5 h-5 w-5 rounded-full bg-white shadow-md transform-gpu transition-all duration-300 peer-checked:translate-x-5"></span></div> <span${attr_class(`text-[10px] font-medium ${stringify(p.is_active ? "text-amber-600" : "text-slate-500")}`)}>`);
    if (busyToggle.has(p.id)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<svg class="mx-auto h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3"></circle><path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`${escape_html(p.is_active ? "Activo" : "Inactivo")}`);
    }
    $$payload.out.push(`<!--]--></span></label></div> <div class="space-y-3"><div class="flex items-center gap-3"><span class="text-xs font-medium text-slate-600 w-14">Precio:</span> <div class="flex-1 flex items-center gap-2"><input class="flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-right font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all" type="number" min="0" step="100"${attr("value", p.price)}/> `);
    if (busyPrice.has(p.id)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<svg class="h-4 w-4 animate-spin text-amber-600" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3"></circle><path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>`);
    } else {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<span class="text-sm font-bold text-slate-900 whitespace-nowrap">${escape_html(fmt(p.price))}</span>`);
    }
    $$payload.out.push(`<!--]--></div></div> <div class="flex items-center gap-3"><span class="text-xs font-medium text-slate-600 w-14">Stock:</span> <div class="flex-1 flex items-center gap-2"><input class="w-20 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-right font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all" type="number" min="0"${attr("value", p.stock)}/> `);
    if (busyStock.has(p.id)) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<svg class="h-4 w-4 animate-spin text-amber-600" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3"></circle><path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--> `);
    if (Number(p.stock) <= 0) {
      $$payload.out.push("<!--[-->");
      $$payload.out.push(`<span class="rounded-full bg-gradient-to-r from-rose-500 to-red-500 px-3 py-1 text-xs font-semibold text-white shadow-md">Sin stock</span>`);
    } else {
      $$payload.out.push("<!--[!-->");
      if (Number(p.stock) <= LOW_STOCK_LIMIT) {
        $$payload.out.push("<!--[-->");
        $$payload.out.push(`<span class="rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-3 py-1 text-xs font-semibold text-white shadow-md">Stock bajo</span>`);
      } else {
        $$payload.out.push("<!--[!-->");
      }
      $$payload.out.push(`<!--]-->`);
    }
    $$payload.out.push(`<!--]--></div></div></div> <div><label class="block"><span class="text-xs font-medium text-slate-600 mb-1.5 block">Categoría</span> <select class="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 hover:border-slate-300 transition-all">`);
    $$payload.select_value = p.category?.id ?? "";
    $$payload.out.push(`<option value=""${maybe_selected($$payload, "")}>Sin categoría</option><!--[-->`);
    for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
      let c = each_array_2[$$index_1];
      $$payload.out.push(`<option${attr("value", c.id)}${maybe_selected($$payload, c.id)}>${escape_html(c.name)}</option>`);
    }
    $$payload.out.push(`<!--]-->`);
    $$payload.select_value = void 0;
    $$payload.out.push(`</select></label></div> <div class="pt-2 border-t border-slate-100"><div class="space-y-3"><div><span class="text-xs font-medium text-slate-600 block mb-2">Imagen principal</span> <label class="relative inline-flex cursor-pointer group"><input type="file" accept="image/*" class="sr-only"${attr("disabled", busyMain.has(p.id), true)}/> <span class="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-amber-400 hover:text-amber-700 hover:bg-amber-50 active:scale-95 disabled:opacity-60 transition-all duration-200"><svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg> ${escape_html(busyMain.has(p.id) ? "Subiendo…" : "Seleccionar")}</span></label></div> <div><div class="flex items-center justify-between mb-2"><span class="text-xs font-medium text-slate-600">Galería de imágenes</span> <span class="text-xs text-slate-500 font-medium">(${escape_html(p.images?.length || 0)})</span></div> <label class="relative inline-flex cursor-pointer group"><input type="file" accept="image/*" multiple class="sr-only"${attr("disabled", busyGal.has(p.id), true)}/> <span class="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 active:scale-95 disabled:opacity-60 transition-all duration-200"><svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> ${escape_html(busyGal.has(p.id) ? "Subiendo…" : "Agregar imágenes")}</span></label> `);
    if ((p.images?.length || 0) > 0) {
      $$payload.out.push("<!--[-->");
      const each_array_3 = ensure_array_like(p.images ?? []);
      $$payload.out.push(`<div class="grid grid-cols-4 gap-2 mt-3"><!--[-->`);
      for (let $$index_2 = 0, $$length2 = each_array_3.length; $$index_2 < $$length2; $$index_2++) {
        let img = each_array_3[$$index_2];
        $$payload.out.push(`<div class="relative group/img rounded-lg overflow-hidden ring-2 ring-slate-200 hover:ring-amber-400 transition-all"><img${attr("src", img.image)} alt="Galería" class="h-20 w-full object-cover"/> <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent opacity-0 group-hover/img:opacity-100 transition-opacity"><button type="button" class="absolute bottom-1 right-1 rounded-lg bg-rose-600 text-white text-[10px] font-medium px-2 py-1 hover:bg-rose-700 active:scale-95 disabled:opacity-60 transition-all shadow-lg"${attr("disabled", busyDelImg.has(`${p.id}:${img.id}`), true)}>${escape_html(busyDelImg.has(`${p.id}:${img.id}`) ? "…" : "Eliminar")}</button></div></div>`);
      }
      $$payload.out.push(`<!--]--></div>`);
    } else {
      $$payload.out.push("<!--[!-->");
    }
    $$payload.out.push(`<!--]--></div></div></div></div></article>`);
  }
  $$payload.out.push(`<!--]--></div> `);
  if (totalPages > 1) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="mt-8 flex flex-wrap items-center justify-center gap-4"><button class="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 hover:shadow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white transition-all duration-200"${attr("disabled", page === 1, true)}><svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Anterior</button> <div class="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 px-5 py-2.5 shadow-sm ring-1 ring-amber-100"><span class="text-sm font-medium text-slate-700">Página <span class="font-bold text-amber-700">${escape_html(page)}</span> de <span class="font-bold text-amber-700">${escape_html(totalPages)}</span></span></div> <button class="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 hover:shadow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white transition-all duration-200"${attr("disabled", page === totalPages, true)}>Siguiente <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button> <div class="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 shadow-sm"><span class="text-xs font-medium text-slate-600">Mostrar:</span> <select class="rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all">`);
    $$payload.select_value = perPage;
    $$payload.out.push(`<option value="6"${maybe_selected($$payload, "6")}>6</option><option value="10"${maybe_selected($$payload, "10")}>10</option><option value="18"${maybe_selected($$payload, "18")}>18</option><option value="30"${maybe_selected($$payload, "30")}>30</option>`);
    $$payload.select_value = void 0;
    $$payload.out.push(`</select></div></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></section>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-Dy2w-rYq.js.map
