<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminGetOrderStats,
    type AdminOrderStats,
    adminGetVisitStats,
    type VisitPoint
  } from '$lib/api.admin';
  import { toastError } from '$lib/ui/toast';
  import { chart } from 'svelte-apexcharts';

  const clp = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format;

  // estados de carga
  let loading = true;        // botón "Actualizar" (ventas)
  let initialLoading = true; // skeleton sólo primera vez
  let loadingVisits = true;  // gráfico de visitas

  // stats de ventas
  let stats: AdminOrderStats = {
    total_orders: 0,
    total_revenue: 0,
    last_30_revenue: 0,
    last_30_count: 0,
    by_status: [],
    by_category: [],
    top_products: []
  };

  // puntos del gráfico de visitas
  let visitPoints: VisitPoint[] = [];

  // Opciones del gráfico
  $: chartOptions = {
    series: [
      {
        name: 'Visitas',
        data: visitPoints.map((p) => p.visits)
      }
    ],
    chart: {
      type: 'area',
      height: 320,
      fontFamily: 'inherit',
      toolbar: { show: false },
      zoom: { enabled: false }
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 3,
      colors: ['#0ea5e9'] // sky-500
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.05,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: '#0ea5e9',
            opacity: 0.4
          },
          {
            offset: 100,
            color: '#0ea5e9',
            opacity: 0.05
          }
        ]
      }
    },
    xaxis: {
      categories: visitPoints.map((p) => fmtDayLabel(p.date)),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: '#64748b',
          fontSize: '11px'
        }
      },
      tooltip: { enabled: false }
    },
    yaxis: {
      labels: {
        style: {
          colors: '#64748b',
          fontSize: '11px'
        },
        formatter: (val: number) => val.toFixed(0)
      }
    },
    grid: {
      borderColor: '#f1f5f9',
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
      padding: { top: 0, right: 0, bottom: 0, left: 10 }
    },
    tooltip: {
      theme: 'light',
      y: {
        formatter: (val: number) => `${val} visita(s)`
      }
    },
    colors: ['#0ea5e9']
  };

  onMount(async () => {
    await Promise.all([loadStats(), loadVisits()]);
    initialLoading = false;
  });

  async function loadStats() {
    loading = true;
    try {
      const res = await adminGetOrderStats();
      stats = {
        total_orders: Number(res.total_orders ?? 0),
        total_revenue: Number(res.total_revenue ?? 0),
        last_30_revenue: Number(res.last_30_revenue ?? 0),
        last_30_count: Number(res.last_30_count ?? 0),
        by_status: res.by_status ?? [],
        by_category: res.by_category ?? [],
        top_products: res.top_products ?? []
      };
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      loading = false;
    }
  }

  async function loadVisits() {
    loadingVisits = true;
    try {
      const res = await adminGetVisitStats(14); // últimos 14 días
      visitPoints = res.points ?? [];
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      loadingVisits = false;
    }
  }

  function statusLabel(status: string) {
    if (status === 'paid') return 'Pagada';
    if (status === 'pending') return 'Pendiente';
    if (status === 'in_production') return 'En producción';
    if (status === 'ready') return 'Lista';
    if (status === 'delivered') return 'Entregada';
    if (status === 'cancelled') return 'Cancelada';
    return status;
  }

  function statusColorClass(status: string) {
    if (status === 'paid') return 'bg-emerald-500';
    if (status === 'pending') return 'bg-amber-500';
    if (status === 'in_production') return 'bg-sky-500';
    if (status === 'cancelled') return 'bg-rose-500';
    return 'bg-slate-400';
  }

  // máximos para normalizar barras de ventas
  $: maxCatTotal = stats.by_category.length
    ? Math.max(...stats.by_category.map((c) => Number(c.total || 0)))
    : 1;

  $: maxStatusCount = stats.by_status.length
    ? Math.max(...stats.by_status.map((s) => Number(s.count || 0)))
    : 1;

  $: maxProductQty = stats.top_products.length
    ? Math.max(...stats.top_products.map((p) => Number(p.qty || 0)))
    : 1;

  function fmtDayLabel(dateStr: string) {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'short'
      });
    } catch {
      return dateStr;
    }
  }
</script>

<section class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-cyan-50/30 to-sky-50/20"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/20 via-transparent to-transparent"></div>
  
  <div class="mx-auto max-w-7xl px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-cyan-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            Panel de Estadísticas
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ventas y Visitas
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Resumen completo de órdenes, ingresos, desempeño por estado, categoría, productos y tendencias de visitas al sitio.
          </p>
        </div>

        <button
          type="button"
          class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20 hover:bg-white/20 active:scale-95 disabled:opacity-60 transition-all duration-200"
          on:click={() => { loadStats(); loadVisits(); }}
          disabled={loading || loadingVisits}
          title="Actualizar datos"
        >
          {#if loading || loadingVisits}
            <svg class="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
            </svg>
          {:else}
            <svg class="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
              <path d="M4 4v6h6M20 20v-6h-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M5 15a7 7 0 0 0 11 3l3-3M19 9a7 7 0 0 0-11-3L5 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          {/if}
        </button>
      </div>
    </header>

  <!-- PREMIUM KPI CARDS -->
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-cyan-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
            </svg>
          </div>
          <span class="text-xs font-medium text-slate-600">Órdenes Pagadas</span>
        </div>
        <p class="text-3xl font-bold text-slate-900 mb-2">
          {stats.total_orders}
        </p>
        <p class="text-xs text-slate-500">
          Total de órdenes con estado <span class="font-semibold text-cyan-600">pagada</span>
        </p>
      </div>
    </div>

    <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-emerald-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
            </svg>
          </div>
          <span class="text-xs font-medium text-slate-600">Ingresos Totales</span>
        </div>
        <p class="text-3xl font-bold text-slate-900 mb-2">
          {clp(stats.total_revenue || 0)}
        </p>
        <p class="text-xs text-slate-500">
          Considerando sólo órdenes pagadas
        </p>
      </div>
    </div>

    <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
            </svg>
          </div>
          <span class="text-xs font-medium text-slate-600">Últimos 30 Días</span>
        </div>
        <p class="text-3xl font-bold text-slate-900 mb-2">
          {clp(stats.last_30_revenue || 0)}
        </p>
        <p class="text-xs text-slate-500">
          {stats.last_30_count} orden(es) en el último mes
        </p>
      </div>
    </div>

    <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-purple-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
            </svg>
          </div>
          <span class="text-xs font-medium text-slate-600">Ticket Promedio</span>
        </div>
        <p class="text-3xl font-bold text-slate-900 mb-2">
          {stats.last_30_count ? clp((stats.last_30_revenue || 0) / stats.last_30_count) : '—'}
        </p>
        <p class="text-xs text-slate-500">
          Promedio por orden del mes
        </p>
      </div>
    </div>
  </div>

  <!-- Charts / panels -->
  {#if initialLoading}
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse" />
      <div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse" />
      <div class="h-80 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse" />
    </div>
  {:else}
    <div class="grid gap-6 lg:grid-cols-3" class:opacity-60={loading || loadingVisits}>
      <!-- PREMIUM: Orders by Status -->
      <section class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <div class="absolute inset-0 bg-gradient-to-br from-cyan-50/30 via-transparent to-transparent pointer-events-none"></div>
        
        <div class="relative mb-4">
          <h2 class="text-base font-bold text-slate-900 mb-1">
            Órdenes por Estado
          </h2>
          <p class="text-xs text-slate-600">
            Cantidad y monto total por estado de la orden
          </p>
        </div>

        {#if stats.by_status.length}
          <div class="relative space-y-4">
            {#each stats.by_status as s}
              <div class="flex items-start gap-3">
                <span class={`mt-1 h-3 w-3 rounded-full ${statusColorClass(s.status)} ring-2 ring-white shadow-md`} />
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between text-sm font-medium text-slate-700 mb-2">
                    <span>{statusLabel(s.status)}</span>
                    <span class="text-slate-900">{s.count}</span>
                  </div>
                  <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                    <div
                      class={`h-full rounded-full ${statusColorClass(s.status)} transition-all duration-500`}
                      style={`width: ${(Number(s.count || 0) / maxStatusCount) * 100}%;`}
                    />
                  </div>
                  <p class="mt-2 text-xs font-semibold text-slate-600">
                    {clp(Number(s.total || 0))}
                  </p>
                </div>
              </div>
            {/each}
          </div>
        {:else}
          <p class="relative text-sm text-slate-500 text-center py-8">Aún no hay datos de órdenes</p>
        {/if}
      </section>

      <!-- PREMIUM: Sales by Category -->
      <section class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <div class="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-transparent to-transparent pointer-events-none"></div>
        
        <div class="relative mb-4">
          <h2 class="text-base font-bold text-slate-900 mb-1">
            Ventas por Categoría
          </h2>
          <p class="text-xs text-slate-600">
            Total vendido por categoría en órdenes pagadas
          </p>
        </div>

        {#if stats.by_category.length}
          <div class="relative space-y-4">
            {#each stats.by_category as c}
              <div class="space-y-2">
                <div class="flex justify-between text-sm font-medium text-slate-700">
                  <span class="truncate">{c.name}</span>
                  <span class="text-slate-900">{clp(Number(c.total || 0))}</span>
                </div>
                <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                    style={`width: ${(Number(c.total || 0) / maxCatTotal) * 100}%;`}
                  />
                </div>
                <p class="text-xs text-slate-600">
                  {c.qty} unidad(es)
                </p>
              </div>
            {/each}
          </div>
        {:else}
          <p class="relative text-sm text-slate-500 text-center py-8">No hay categorías con ventas aún</p>
        {/if}
      </section>

      <!-- PREMIUM: Top Products -->
      <section class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <div class="absolute inset-0 bg-gradient-to-br from-emerald-50/30 via-transparent to-transparent pointer-events-none"></div>
        
        <div class="relative mb-4">
          <h2 class="text-base font-bold text-slate-900 mb-1">
            Top Productos
          </h2>
          <p class="text-xs text-slate-600">
            Productos más vendidos (sólo órdenes pagadas)
          </p>
        </div>

        {#if stats.top_products.length}
          <div class="relative space-y-4">
            {#each stats.top_products as p, i}
              <div class="flex items-start gap-3">
                <div class="mt-0.5 h-8 w-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-xs font-bold text-white flex items-center justify-center shadow-lg">
                  {i + 1}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-slate-900 truncate mb-1">
                    {p.name}
                  </p>
                  <p class="text-xs text-slate-600 mb-2">
                    {p.qty} unidad(es) · {clp(Number(p.total || 0))}
                  </p>
                  <div class="h-2 rounded-full bg-slate-100 overflow-hidden shadow-inner">
                    <div
                      class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                      style={`width: ${(Number(p.qty || 0) / maxProductQty) * 100}%;`}
                    />
                  </div>
                </div>
              </div>
            {/each}
          </div>
        {:else}
          <p class="relative text-sm text-slate-500 text-center py-8">Aún no hay productos vendidos</p>
        {/if}
      </section>
    </div>

    <!-- PREMIUM: Visit Trend Chart -->
    <section class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
      <div class="absolute inset-0 bg-gradient-to-br from-sky-50/30 via-transparent to-transparent pointer-events-none"></div>
      
      <div class="relative flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 class="text-lg font-bold text-slate-900 mb-1">
            Tendencia de Visitas al Sitio
          </h2>
          <p class="text-sm text-slate-600">
            Número de visitas registradas por día en el sitio web (últimos 14 días)
          </p>
        </div>
      </div>

      {#if loadingVisits}
        <div class="h-80 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse" />
      {:else if !visitPoints.length}
        <div class="relative text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50">
          <svg class="mx-auto h-12 w-12 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p class="text-sm font-medium text-slate-700 mb-1">No hay visitas registradas</p>
          <p class="text-xs text-slate-500">
            Cuando el layout llame a <code class="px-2 py-0.5 rounded-lg bg-slate-200 text-xs font-mono">trackVisitOncePerDay()</code>, aquí verás la tendencia
          </p>
        </div>
      {:else}
        <div class="relative h-80 w-full" use:chart={chartOptions} />
      {/if}
    </section>
  {/if}
  </div>
</section>
