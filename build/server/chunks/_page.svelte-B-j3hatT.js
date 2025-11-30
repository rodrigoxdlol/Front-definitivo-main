import { w as push, O as ensure_array_like, y as pop } from './index2-DfNFfA2F.js';
import './toast-B6tNPUnF.js';
import { e as escape_html, b as attr } from './attributes-B0nUXUtT.js';
import './index-a8WBtHam.js';

function _page($$payload, $$props) {
  push();
  let totalImages, activeImages;
  let items = [];
  let loading = true;
  let title = "";
  let caption = "";
  let order = 0;
  let creating = false;
  let busyOrder = false;
  totalImages = items.length;
  activeImages = items.filter((x) => x.is_active).length;
  $$payload.out.push(`<section class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent"></div> <div class="mx-auto max-w-7xl px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-blue-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span></span> Galería de Imágenes</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Imágenes de Galería</h1> <p class="text-sm text-slate-300 max-w-2xl">Gestiona las imágenes de la sección de galería con control total sobre títulos, descripciones, orden y estado.</p></div> <div class="flex items-center gap-3"><div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20"><div class="text-xs text-slate-300 mb-0.5">Imágenes Activas</div> <div class="text-2xl font-bold text-white">${escape_html(activeImages)}<span class="text-sm text-slate-400">/${escape_html(totalImages)}</span></div></div> <button type="button" class="rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-3 ring-1 ring-white/20 hover:bg-white/20 active:scale-95 disabled:opacity-60 transition-all duration-200"${attr("disabled", loading, true)} title="Actualizar datos">`);
  {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<svg class="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3"></circle><path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>`);
  }
  $$payload.out.push(`<!--]--></button></div></div></header> <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-blue-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5"><div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/40 via-indigo-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div> <div class="relative flex items-start justify-between gap-4 mb-6"><div><div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/30 mb-3"><svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"></path></svg> Nueva Imagen Galería</div> <h2 class="text-xl font-bold text-slate-900">Agregar a la galería</h2> <p class="text-sm text-slate-600 mt-1">Sube una imagen y define el texto que se mostrará junto a ella.</p></div></div> <div class="relative grid sm:grid-cols-5 gap-4 items-start"><div class="sm:col-span-2"><span class="block text-xs font-medium text-slate-700 mb-2">Imagen de galería</span> <label class="group inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 cursor-pointer hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"><span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-md group-hover:shadow-lg transition-shadow"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M12 5v14m0-14L8 9m4-4 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span> <span>Seleccionar imagen</span> <input type="file" accept="image/*" class="sr-only"/></label> <p class="mt-2 text-[11px] text-slate-500">Formatos: JPG, PNG. Máx 10MB.</p> `);
  {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div> <label><span class="block text-xs font-medium text-slate-700 mb-2">Título</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md" placeholder="Ej: Foto del taller"${attr("value", title)}/></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Descripción</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md" placeholder="Texto breve"${attr("value", caption)}/></label> <label><span class="block text-xs font-medium text-slate-700 mb-2">Orden</span> <input class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md" type="number" min="0"${attr("value", order)}/> <p class="mt-2 text-[11px] text-slate-500">Menor número = primera posición</p></label></div> <div class="relative mt-6 flex justify-end"><button type="button"${attr("disabled", creating, true)} class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"><div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div> `);
  {
    $$payload.out.push("<!--[!-->");
    $$payload.out.push(`<svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"></path></svg> <span class="relative">Guardar Imagen</span>`);
  }
  $$payload.out.push(`<!--]--></button></div></div> <div class="space-y-4">`);
  {
    $$payload.out.push("<!--[-->");
    const each_array = ensure_array_like(Array(3));
    $$payload.out.push(`<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      each_array[$$index];
      $$payload.out.push(`<div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"><div class="h-40 rounded-xl bg-slate-100 animate-pulse"></div> <div class="h-3 rounded bg-slate-100 animate-pulse"></div> <div class="h-3 rounded bg-slate-100 animate-pulse w-2/3"></div></div>`);
    }
    $$payload.out.push(`<!--]--></div>`);
  }
  $$payload.out.push(`<!--]--></div> `);
  if (items.length) {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="mt-6 flex justify-end"><button type="button" class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"${attr("disabled", busyOrder, true)}><div class="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"></div> `);
    {
      $$payload.out.push("<!--[!-->");
      $$payload.out.push(`<svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path></svg> <span class="relative">Guardar Orden</span>`);
    }
    $$payload.out.push(`<!--]--></button></div>`);
  } else {
    $$payload.out.push("<!--[!-->");
  }
  $$payload.out.push(`<!--]--></div></section>`);
  pop();
}

export { _page as default };
//# sourceMappingURL=_page.svelte-B-j3hatT.js.map
