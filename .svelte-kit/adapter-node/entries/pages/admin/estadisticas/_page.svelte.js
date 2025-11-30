import { a as attr, e as escape_html } from "../../../../chunks/attributes.js";
import { B as pop, z as push } from "../../../../chunks/index2.js";
import "../../../../chunks/toast.js";
import "apexcharts";
function _page($$payload, $$props) {
  push();
  const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format;
  let loading = true;
  let stats = {
    total_orders: 0,
    last_30_count: 0,
    by_status: [],
    by_category: [],
    top_products: []
  };
  let visitPoints = [];
  function fmtDayLabel(dateStr) {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("es-CL", { day: "2-digit", month: "short" });
    } catch {
      return dateStr;
    }
  }
  ({
    series: [{ name: "Visitas", data: visitPoints.map((p) => p.visits) }],
    chart: {
      type: "area",
      height: 320,
      fontFamily: "inherit",
      toolbar: { show: false },
      zoom: { enabled: false }
    },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3, colors: ["#0ea5e9"] },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.05,
        stops: [0, 100],
        colorStops: [
          { offset: 0, color: "#0ea5e9", opacity: 0.4 },
          { offset: 100, color: "#0ea5e9", opacity: 0.05 }
        ]
      }
    },
    xaxis: {
      categories: visitPoints.map((p) => fmtDayLabel(p.date)),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#64748b", fontSize: "11px" } },
      tooltip: { enabled: false }
    },
    yaxis: {
      labels: {
        style: { colors: "#64748b", fontSize: "11px" },
        formatter: (val) => val.toFixed(0)
      }
    },
    grid: {
      borderColor: "#f1f5f9",
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
      padding: { top: 0, right: 0, bottom: 0, left: 10 }
    },
    tooltip: {
      theme: "light",
      y: { formatter: (val) => `${val} visita(s)` }
    },
    colors: ["#0ea5e9"]
  });
  stats.by_category.length ? Math.max(...stats.by_category.map((c) => Number(c.total || 0))) : 1;
  stats.by_status.length ? Math.max(...stats.by_status.map((s) => Number(s.count || 0))) : 1;
  stats.top_products.length ? Math.max(...stats.top_products.map((p) => Number(p.qty || 0))) : 1;
  $$payload.out.push(`<section class="relative min-h-screen"><div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-sky-50/20"></div> <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/20 via-transparent to-transparent"></div> <div class="mx-auto max-w-7xl px-4 py-8 space-y-8"><header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl"><div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-600/20 via-transparent to-transparent"></div> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div class="space-y-3"><div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-cyan-200 ring-1 ring-white/20"><span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span></span> Panel de Estadísticas</div> <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">Ventas y Visitas</h1> <p class="text-sm text-slate-300 max-w-2xl">Resumen completo de órdenes, ingresos, desempeño por estado, categoría, productos y tendencias de visitas al sitio.</p></div> <button type="button" class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20 hover:bg-white/20 active:scale-95 disabled:opacity-60 transition-all duration-200"${attr("disabled", loading, true)} title="Actualizar datos">`);
  {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<svg class="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"></path></svg>`);
  }
  $$payload.out.push(`<!--]--></button></div></header> <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"><div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-cyan-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="flex items-center gap-2 mb-3"><div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"></path></svg></div> <span class="text-xs font-medium text-slate-600">Órdenes Pagadas</span></div> <p class="text-3xl font-bold text-slate-900 mb-2">${escape_html(stats.total_orders)}</p> <p class="text-xs text-slate-500">Total de órdenes con estado <span class="font-semibold text-cyan-600">pagada</span></p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-emerald-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="flex items-center gap-2 mb-3"><div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg></div> <span class="text-xs font-medium text-slate-600">Ingresos Totales</span></div> <p class="text-3xl font-bold text-slate-900 mb-2">${escape_html(clp(0))}</p> <p class="text-xs text-slate-500">Considerando sólo órdenes pagadas</p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="flex items-center gap-2 mb-3"><div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"></path></svg></div> <span class="text-xs font-medium text-slate-600">Últimos 30 Días</span></div> <p class="text-3xl font-bold text-slate-900 mb-2">${escape_html(clp(0))}</p> <p class="text-xs text-slate-500">${escape_html(stats.last_30_count)} orden(es) en el último mes</p></div></div> <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-purple-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300"><div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div> <div class="relative"><div class="flex items-center gap-2 mb-3"><div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center shadow-lg"><svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path></svg></div> <span class="text-xs font-medium text-slate-600">Ticket Promedio</span></div> <p class="text-3xl font-bold text-slate-900 mb-2">${escape_html("—")}</p> <p class="text-xs text-slate-500">Promedio por orden del mes</p></div></div></div> `);
  {
    $$payload.out.push("<!--[-->");
    $$payload.out.push(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse"></div> <div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse"></div> <div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse"></div></div>`);
  }
  $$payload.out.push(`<!--]--></div></section>`);
  pop();
}
export {
  _page as default
};
