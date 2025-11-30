import { w as push, O as ensure_array_like, y as pop } from './index2-DfNFfA2F.js';
import './toast-B6tNPUnF.js';
import { e as escape_html, b as attr } from './attributes-B0nUXUtT.js';
import './index-a8WBtHam.js';

function _page($$payload, $$props) {
  push();
  let saving = false;
  let items = [];
  let title = "";
  let caption = "";
  let order = "";
  $$payload.out.push(`<section class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-purple-50/30 to-violet-50/20"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-transparent"></div> <div class="mx-auto max-w-6xl px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-purple-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span></span> Gestión de Noticias</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Noticias e Imágenes</h1> <p class="text-sm text-slate-300 max-w-2xl">Gestiona las novedades, rifas y productos destacados que se mostrarán en la sección <span class="font-semibold text-purple-300">/noticias</span> del sitio público.</p></div> <div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20"><div class="text-xs text-slate-300 mb-0.5">Total Noticias</div> <div class="text-2xl font-bold text-white">${escape_html(items.length)}</div></div></div></header> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-purple-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5"><div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-100/40 via-violet-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div> <div class="relative mb-6"><div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-purple-500/30 mb-3"><svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"></path></svg> Nueva Noticia</div> <h2 class="text-xl font-bold text-slate-900">Agregar noticia</h2> <p class="text-sm text-slate-600 mt-1">Publica novedades, rifas y productos destacados con imagen y descripción.</p></div> <form class="relative grid gap-6 md:grid-cols-2"><div class="space-y-4"><div><label class="block text-xs font-medium text-slate-700 mb-2">Título de la noticia</label> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md" placeholder="Ej: Rifa cocina a leña invierno"${attr("value", title)}/></div> <div><label class="block text-xs font-medium text-slate-700 mb-2">Descripción breve (opcional)</label> <textarea class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all resize-none focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md" rows="3" placeholder="Participa en la rifa comprando desde el 1 al 30 de agosto…">`);
  const $$body = escape_html(caption);
  if ($$body) {
    $$payload.out.push(`${$$body}`);
  }
  $$payload.out.push(`</textarea></div> <div><label class="block text-xs font-medium text-slate-700 mb-2">Orden de visualización</label> <input type="number" min="0" class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md"${attr("value", order)}/> <p class="mt-2 text-xs text-slate-500">Números menores aparecen primero en el sitio.</p></div></div> <div class="space-y-4"><div><label class="block text-xs font-medium text-slate-700 mb-2">Imagen de la noticia</label> <div class="relative"><input type="file" accept="image/*" class="block w-full text-sm text-slate-600 file:mr-4 file:py-3 file:px-4 file:rounded-2xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-purple-500 file:to-violet-500 file:text-white file:shadow-md hover:file:shadow-lg hover:file:scale-[1.02] file:transition-all file:duration-200 file:cursor-pointer"/></div> <p class="mt-2 text-xs text-slate-500">JPG o PNG. Ideal: 1200×900 px.</p></div> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--> <div class="pt-2"><button type="submit" class="group relative inline-flex items-center justify-center gap-2 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"${attr("disabled", saving, true)}><div class="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"></div> `);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<svg class="relative h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"></path></svg> <span class="relative">Publicar Noticia</span>`);
  }
  $$payload.out.push(`<!--]--></button></div></div></form></div> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5"><div class="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-transparent to-violet-50/20 pointer-events-none"></div> <div class="relative mb-6"><h2 class="text-lg font-bold text-slate-900">Noticias publicadas</h2> <p class="text-sm text-slate-600 mt-1">Gestiona las noticias activas y archivadas.</p></div> `);
  {
    $$payload.out.push("<!--[-->");
    const each_array = ensure_array_like(Array(6));
    $$payload.out.push(`<div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      each_array[$$index];
      $$payload.out.push(`<div class="h-64 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse"></div>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  }
  $$payload.out.push(`<!--]--></div></div></section>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-DHDsu18m.js.map
