<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminListOrders,
    adminUpdateOrderStatus,
    adminGetOrder,
    adminGetOrderStats,
    type AdminOrder,
    type AdminOrderListParams
  } from '$lib/api.admin';
  import { API } from '$lib/api';
  import { toastError, toastSuccess } from '$lib/ui/toast';

  const clp = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0
  }).format;

  // URL base para exportar CSV
  const CSV_URL = `${API}/api/admin/orders/export-csv/`;

  // ------- Tipos de stats locales (adaptamos lo que viene del backend) -------
  type StatusStat = { status: string; count: number; total: number | string };
  type CategoryStat = { category: string | null; total: number | string };
  type ProductStat = { product: string | null; qty: number; total: number | string };

  // ------- Tipo de estado de orden -------
  type Status =
    | 'pending'
    | 'paid'
    | 'in_production'
    | 'ready'
    | 'delivered'
    | 'cancelled';

  // ------- Estado principal -------
  let loading = true;
  let error = '';

  let orders: AdminOrder[] = [];
  let count = 0;
  let page = 1;
  const PAGE_SIZE = 15;

  // filtros
  let statusFilter: 'all' | Status = 'all';
  let emailFilter = '';
  let dateFrom = '';
  let dateTo = '';

  // modal detalle
  let openModal = false;
  let detail: any = null;
  let loadingDetail = false;

  // cambios de estado
  let changing = new Set<number>();

  // ------- Estado de estadísticas -------
  let loadingStats = false;
  let stats: {
    by_status: StatusStat[];
    by_category: CategoryStat[];
    top_products: ProductStat[];
  } = {
    by_status: [],
    by_category: [],
    top_products: []
  };

  onMount(() => {
    load();
    loadStats();
  });

  // ------- helper para URL de CSV (respeta filtros) -------
  function buildCsvUrl(): string {
    const params = new URLSearchParams();

    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (emailFilter.trim()) params.set('email', emailFilter.trim());
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);

    const qs = params.toString();
    return qs ? `${CSV_URL}?${qs}` : CSV_URL;
  }

  // ------- Cargar órdenes -------  
  async function load() {
    loading = true;
    error = '';
    try {
      const params: AdminOrderListParams = {
        page,
        page_size: PAGE_SIZE,
        status: statusFilter
      };

      if (emailFilter.trim()) params.email = emailFilter.trim();
      if (dateFrom) params.date_from = dateFrom;
      if (dateTo) params.date_to = dateTo;

      const res = await adminListOrders(params);

      if (Array.isArray(res)) {
        orders = res;
        count = res.length;
      } else {
        orders = res.results ?? [];
        count = res.count ?? orders.length;
      }
    } catch (e: any) {
      error = String(e?.message ?? e);
      orders = [];
      count = 0;
      toastError(error);
    } finally {
      loading = false;
    }
  }

  // ------- Cargar estadísticas -------  
  async function loadStats() {
    loadingStats = true;
    try {
      const params: AdminOrderListParams = {
        status: statusFilter !== 'all' ? statusFilter : undefined,
        email: emailFilter.trim() || undefined,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined
      };

      const res: any = await adminGetOrderStats(params);

      // Adaptamos el shape del backend al shape local usado en el template
      stats = {
        by_status: (res.by_status ?? []).map((s: any) => ({
          status: s.status,
          count: s.count ?? 0,
          total: s.total ?? 0
        })),
        by_category: (res.by_category ?? []).map((c: any) => ({
          category: c.name ?? 'Sin categoría',
          total: c.total ?? 0
        })),
        top_products: (res.top_products ?? []).map((p: any) => ({
          product: p.name ?? 'Producto',
          qty: p.qty ?? 0,
          total: p.total ?? 0
        }))
      };
    } catch (e: any) {
      toastError(String(e?.message ?? e));
      stats = { by_status: [], by_category: [], top_products: [] };
    } finally {
      loadingStats = false;
    }
  }

  function applyFilters() {
    page = 1;
    load();
    loadStats();
  }

  function resetFilters() {
    statusFilter = 'all';
    emailFilter = '';
    dateFrom = '';
    dateTo = '';
    page = 1;
    load();
    loadStats();
  }

  $: totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

  // ------- Detalle y cambio de estado -------  
  async function openDetail(order: AdminOrder) {
    openModal = true;
    loadingDetail = true;
    detail = null;
    try {
      detail = await adminGetOrder(order.id);
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      loadingDetail = false;
    }
  }

  function closeModal() {
    if (loadingDetail) return;
    openModal = false;
    detail = null;
  }

  async function changeStatus(order: AdminOrder, newStatus: Status) {
    if (order.status === newStatus) return;

    let confirmMsg = `¿Cambiar la orden ${order.number} a estado "${statusLabel(
      newStatus
    )}"?`;

    if (newStatus === 'paid') {
      confirmMsg = `¿Marcar la orden ${order.number} como PAGADA?`;
    } else if (newStatus === 'cancelled') {
      confirmMsg = `¿Cancelar la orden ${order.number}?`;
    }

    if (!confirm(confirmMsg)) return;

    const setCopy = new Set(changing);
    setCopy.add(order.id);
    changing = setCopy;

    const prevStatus = order.status;

    // optimista
    orders = orders.map((o) => (o.id === order.id ? { ...o, status: newStatus } : o));
    if (detail && detail.id === order.id) {
      detail = { ...detail, status: newStatus };
    }

    try {
      await adminUpdateOrderStatus(order.id, newStatus);
      toastSuccess('Estado actualizado');
      // refrescar stats porque cambió el estado
      loadStats();
    } catch (e: any) {
      // revertir
      orders = orders.map((o) => (o.id === order.id ? { ...o, status: prevStatus } : o));
      if (detail && detail.id === order.id) {
        detail = { ...detail, status: prevStatus };
      }
      toastError(String(e?.message ?? e));
    } finally {
      const copy2 = new Set(changing);
      copy2.delete(order.id);
      changing = copy2;
    }
  }

  function statusBadgeClass(status: string) {
    if (status === 'paid') return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    if (status === 'pending') return 'bg-amber-50 text-amber-700 ring-amber-200';
    if (status === 'in_production')
      return 'bg-sky-50 text-sky-700 ring-sky-200';
    if (status === 'ready') return 'bg-indigo-50 text-indigo-700 ring-indigo-200';
    if (status === 'delivered')
      return 'bg-slate-900/90 text-white ring-slate-300';
    if (status === 'cancelled') return 'bg-rose-50 text-rose-700 ring-rose-200';
    return 'bg-slate-50 text-slate-600 ring-slate-200';
  }

  function statusLabel(status: string) {
    if (status === 'paid') return 'Pagada';
    if (status === 'pending') return 'Pendiente';
    if (status === 'in_production') return 'En producción';
    if (status === 'ready') return 'Lista para retiro';
    if (status === 'delivered') return 'Entregada';
    if (status === 'cancelled') return 'Cancelada';
    return status;
  }

  function parseNotes(notes: string) {
    if (!notes) return { user: [], system: [] };
    const lines = notes.split('\n').filter((l) => l.trim());
    const user = lines.filter((l) => !l.startsWith('[MP'));
    const system = lines.filter((l) => l.startsWith('[MP'));
    return { user, system };
  }
</script>

<div class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-slate-100/30 to-slate-50"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-200/20 via-transparent to-transparent"></div>
  
  <div class="mx-auto max-w-7xl px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-slate-400"></span>
            </span>
            Gestión de Órdenes
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Panel de Órdenes
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Revisa pedidos, cambia estados y ve el detalle de cada compra.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <div class="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-2 text-sm ring-1 ring-white/20">
            <span class="h-2 w-2 rounded-full bg-emerald-400" />
            <span class="font-semibold text-white">{orders.length}</span>
            <span class="text-slate-300">mostradas</span>
          </div>
          <div class="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-2 text-sm ring-1 ring-white/20">
            <span class="font-semibold text-white">{count}</span>
            <span class="text-slate-300">total</span>
          </div>
        </div>
      </div>
    </header>

    <!-- PREMIUM FILTERS -->
    <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
      <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-slate-100/30 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div class="relative space-y-4">
        <div class="flex flex-wrap gap-3 items-end">
          <label class="flex-1 min-w-[200px]">
            <span class="block text-sm font-semibold text-slate-700 mb-2">Buscar por email</span>
            <input
              type="search"
              placeholder="cliente@correo.com"
              bind:value={emailFilter}
              class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500 focus:shadow-md"
            />
          </label>

          <label>
            <span class="block text-sm font-semibold text-slate-700 mb-2">Estado</span>
            <select
              bind:value={statusFilter}
              class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500"
            >
              <option value="all">Todos</option>
              <option value="pending">Pendiente</option>
              <option value="paid">Pagada</option>
              <option value="in_production">En producción</option>
              <option value="ready">Lista para retiro</option>
              <option value="delivered">Entregada</option>
              <option value="cancelled">Cancelada</option>
            </select>
          </label>

          <label>
            <span class="block text-sm font-semibold text-slate-700 mb-2">Desde</span>
            <input
              type="date"
              bind:value={dateFrom}
              class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500"
            />
          </label>

          <label>
            <span class="block text-sm font-semibold text-slate-700 mb-2">Hasta</span>
            <input
              type="date"
              bind:value={dateTo}
              class="rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-slate-500/20 focus:border-slate-500"
            />
          </label>

          <div class="ml-auto flex items-center gap-2">
            <!-- Botón exportar CSV -->
            <a
              href={buildCsvUrl()}
              class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-600/40 hover:scale-[1.02] active:scale-[.98] transition-all duration-200"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
              <span class="relative">Exportar CSV</span>
            </a>

            <button
              type="button"
              class="rounded-2xl px-4 py-2.5 text-sm font-medium ring-2 ring-slate-200 bg-white hover:bg-slate-50 shadow-sm transition-all hover:shadow-md"
              on:click={resetFilters}
            >
              Limpiar
            </button>
            <button
              type="button"
              class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40 hover:scale-[1.02] active:scale-[.98] transition-all duration-200"
              on:click={applyFilters}
            >
              <div class="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span class="relative">Aplicar</span>
            </button>
          </div>
        </div>

        <!-- Resumen rápido de stats -->
        <div class="border-t border-slate-200 pt-4 mt-4">
      <header class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500">
          <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
            <span class="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {count} orden{count === 1 ? '' : 'es'} totales
          </span>
          <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {orders.filter((o) => o.status === 'paid').length} pagadas en esta página
          </span>
        </div>

        {#if loadingStats}
          <p class="text-xs text-slate-400">Calculando estadísticas…</p>
        {:else}
          <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span class="inline-flex items-center gap-1">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {stats.by_status.length} estados
            </span>
            <span class="inline-flex items-center gap-1">
              <span class="h-1.5 w-1.5 rounded-full bg-sky-500" />
              {stats.by_category.length} categorías
            </span>
            <span class="inline-flex items-center gap-1">
              <span class="h-1.5 w-1.5 rounded-full bg-violet-500" />
              {stats.top_products.length} productos destacados
            </span>
          </div>
        {/if}
        </header>
        </div>
      </div>
    </div>

    <!-- PREMIUM STATS CARDS -->
    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Estados -->
      <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <div class="h-8 w-8 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-600/30">
            <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
            </svg>
          </div>
          Ventas por estado
        </h3>

      {#if stats.by_status && stats.by_status.length}
        <table class="w-full text-xs">
          <tbody>
            {#each stats.by_status as s}
              <tr class="border-b last:border-0 border-slate-100">
                <td class="py-1.5 pr-2">
                  <span
                    class={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1 ${statusBadgeClass(
                      s.status
                    )}`}
                  >
                    <span class="h-1.5 w-1.5 rounded-full bg-current/80" />
                    {statusLabel(s.status)}
                  </span>
                </td>
                <td class="py-1.5 text-right text-slate-700">
                  {s.count}
                </td>
                <td class="py-1.5 text-right text-slate-700">
                  {clp(Number(s.total || 0))}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      {:else}
        <p class="text-xs text-slate-500">
          Aún no hay datos de estados.
        </p>
      {/if}
    </div>

      <!-- Ventas por categoría -->
      <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <div class="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-600/30">
            <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
            </svg>
          </div>
          Ventas por categoría
        </h3>

      {#if stats.by_category && stats.by_category.length}
        <div class="space-y-2">
          {#each stats.by_category as c}
            <div class="flex items-center justify-between gap-2 text-xs">
              <div class="flex-1 min-w-0">
                <p class="truncate text-slate-700">
                  {c.category || 'Sin categoría'}
                </p>
              </div>
              <div class="text-right text-slate-700">
                {clp(Number(c.total || 0))}
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <p class="text-xs text-slate-500">
          No hay ventas agrupadas por categoría todavía.
        </p>
      {/if}
    </div>

      <!-- Productos más vendidos -->
      <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
        <h3 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <div class="h-8 w-8 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-600/30">
            <svg class="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
            </svg>
          </div>
          Productos más vendidos
        </h3>

      {#if stats.top_products && stats.top_products.length}
        <div class="space-y-2 text-xs">
          {#each stats.top_products as p, idx}
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span
                  class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-medium text-slate-700"
                >
                  {idx + 1}
                </span>
                <div class="min-w-0">
                  <p class="truncate text-slate-700">
                    {p.product || 'Producto'}
                  </p>
                  <p class="text-[11px] text-slate-500">
                    {p.qty} unidad(es)
                  </p>
                </div>
              </div>
              <div class="text-right text-slate-700">
                {clp(Number(p.total || 0))}
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <p class="text-xs text-slate-500">
          Aún no hay productos con ventas suficientes.
        </p>
      {/if}
    </div>
    </div>

    <!-- PREMIUM TABLE -->
    <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-900/5">
    {#if loading}
      <div class="p-6 space-y-3">
        {#each Array(6) as _}
          <div class="h-9 rounded bg-slate-100 animate-pulse" />
        {/each}
      </div>
    {:else if error}
      <div class="p-6">
        <p class="text-rose-600 text-sm">{error}</p>
      </div>
    {:else if !orders.length}
      <div class="p-6">
        <p class="text-slate-600 text-sm">
          No se encontraron órdenes con esos filtros.
        </p>
      </div>
    {:else}
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th class="px-4 py-3 text-left">N°</th>
              <th class="px-4 py-3 text-left">Fecha</th>
              <th class="px-4 py-3 text-left">Cliente</th>
              <th class="px-4 py-3 text-right">Total</th>
              <th class="px-4 py-3 text-left">Estado</th>
              <th class="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            {#each orders as o (o.id)}
              <tr class="hover:bg-slate-50/80">
                <td class="px-4 py-3 font-mono text-xs text-slate-700">
                  #{o.number}
                </td>
                <td class="px-4 py-3 text-slate-700 whitespace-nowrap">
                  {new Date(o.created_at).toLocaleString('es-CL', {
                    dateStyle: 'short',
                    timeStyle: 'short'
                  })}
                </td>
                <td class="px-4 py-3 text-slate-700 max-w-[220px]">
                  <div class="truncate">{o.email}</div>
                </td>
                <td class="px-4 py-3 text-right font-medium text-slate-900">
                  {clp(Number(o.total || 0))}
                </td>
                <td class="px-4 py-3">
                  <span
                    class={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${statusBadgeClass(
                      o.status
                    )}`}
                  >
                    <span class="h-1.5 w-1.5 rounded-full bg-current/80" />
                    {statusLabel(o.status)}
                  </span>
                </td>
                <td class="px-4 py-3">
                  <div class="flex justify-end items-center gap-2">
                    <button
                      type="button"
                      class="rounded-lg px-2.5 py-1.5 text-xs ring-1 ring-slate-300 text-slate-700 hover:bg-slate-50"
                      on:click={() => openDetail(o)}
                    >
                      Ver detalle
                    </button>

                    <select
                      class="rounded-lg border border-slate-300 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/70 bg-white"
                      value={o.status}
                      on:change={(e) =>
                        changeStatus(
                          o,
                          (e.currentTarget as HTMLSelectElement).value as Status
                        )}
                      disabled={changing.has(o.id)}
                    >
                      <option value="pending">Pendiente</option>
                      <option value="paid">Pagada</option>
                      <option value="in_production">En producción</option>
                      <option value="ready">Lista para retiro</option>
                      <option value="delivered">Entregada</option>
                      <option value="cancelled">Cancelada</option>
                    </select>

                    {#if changing.has(o.id)}
                      <span class="text-[11px] text-slate-400">Guardando…</span>
                    {/if}
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <!-- Paginación -->
      <div class="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 text-sm">
        <div class="text-slate-600">
          Página {page} de {totalPages}
        </div>
        <div class="flex items-center gap-2">
          <button
            class="rounded-lg px-3 py-1.5 ring-1 ring-slate-300 disabled:opacity-50 hover:bg-slate-50"
            on:click={() => {
              if (page > 1) {
                page -= 1;
                load();
              }
            }}
            disabled={page <= 1}
          >
            ← Anterior
          </button>
          <button
            class="rounded-lg px-3 py-1.5 ring-1 ring-slate-300 disabled:opacity-50 hover:bg-slate-50"
            on:click={() => {
              if (page < totalPages) {
                page += 1;
                load();
              }
            }}
            disabled={page >= totalPages}
          >
            Siguiente →
          </button>
        </div>
      </div>
    {/if}
  </div>

    <!-- PREMIUM MINIMALIST MODAL -->
    {#if openModal}
      <div class="fixed inset-0 z-50 grid place-items-center p-4">
        <div class="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" on:click={closeModal}></div>

        <div
          class="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
        >
          <div class="relative">
            <!-- Header minimalista con color -->
            <div class="flex items-start justify-between gap-4 pb-6 border-b border-slate-200">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                  <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-slate-700 to-slate-800 px-2.5 py-1 rounded-md shadow-sm">
                    <svg class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clip-rule="evenodd" />
                    </svg>
                    Orden
                  </span>
                </div>
                <h2 class="text-xl font-bold text-slate-900">
                  #{detail ? detail.number : '...'}
                </h2>
                {#if detail}
                  <p class="text-sm text-slate-500 mt-0.5">{detail.email}</p>
                {/if}
              </div>
              <button
                class="rounded-lg p-1.5 hover:bg-slate-50 transition-colors"
                on:click={closeModal}
                aria-label="Cerrar"
              >
                <svg class="h-5 w-5 text-slate-400" viewBox="0 0 24 24" fill="none">
                  <path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

        {#if loadingDetail}
          <div class="space-y-3 py-8">
            <div class="h-3 rounded bg-slate-100 animate-pulse w-2/3" />
            <div class="h-3 rounded bg-slate-100 animate-pulse w-1/2" />
            <div class="h-20 rounded bg-slate-100 animate-pulse" />
          </div>
        {:else if !detail}
          <p class="text-sm text-rose-600 py-8">No se pudo cargar el detalle.</p>
        {:else}
          <div class="py-6 space-y-6">
            <!-- Info grid con color -->
            <div class="grid grid-cols-2 gap-6">
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-1.5">Cliente</p>
                <p class="text-sm font-medium text-slate-900">{detail.full_name || '-'}</p>
                {#if detail.phone}
                  <p class="text-xs text-slate-500 mt-1">{detail.phone}</p>
                {/if}
              </div>
              <div class="text-right">
                <p class="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-1.5">Fecha</p>
                <p class="text-sm font-medium text-slate-900">
                  {new Date(detail.created_at).toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                </p>
                <p class="text-xs text-slate-500 mt-1">
                  {new Date(detail.created_at).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            <!-- Estado -->
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-2">Estado</p>
              <span class={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium ring-1 ${statusBadgeClass(detail.status)}`}>
                <span class="h-1.5 w-1.5 rounded-full bg-current" />
                {statusLabel(detail.status)}
              </span>
            </div>

            <!-- Dirección si existe -->
            {#if detail.address || detail.city || detail.region}
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-2">Dirección</p>
                <div class="text-sm text-slate-700">
                  <p>{detail.address || '—'}</p>
                  {#if detail.city || detail.region}
                    <p class="text-xs text-slate-500 mt-1">{detail.city || ''}{detail.region ? `, ${detail.region}` : ''}</p>
                  {/if}
                </div>
              </div>
            {/if}

            <!-- Items con color -->
            <div class="border-t border-indigo-100 pt-6">
              <p class="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-3">
                Productos ({detail.items?.length || 0})
              </p>
              <div class="space-y-3">
                {#if detail.items?.length}
                  {#each detail.items as it}
                    <div class="flex items-start justify-between gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-slate-900 truncate">
                          {it.product_name || `Producto #${it.product}`}
                        </p>
                        <p class="text-xs text-slate-500 mt-0.5">
                          {it.qty} × {clp(Number(it.unit_price || 0))}
                        </p>
                      </div>
                      <div class="text-sm font-semibold text-slate-900">
                        {clp(Number(it.subtotal || 0))}
                      </div>
                    </div>
                  {/each}
                {:else}
                  <p class="text-xs text-slate-500 py-4 text-center">No hay productos en esta orden.</p>
                {/if}
              </div>
            </div>

            <!-- Totales con color -->
            <div class="pt-4 border-t border-indigo-100">
              <div class="space-y-2 text-sm">
                <div class="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span class="font-medium">{clp(Number(detail.subtotal || 0))}</span>
                </div>
                <div class="flex justify-between text-slate-600">
                  <span>Envío</span>
                  <span class="font-medium">{clp(Number(detail.shipping || 0))}</span>
                </div>
                <div class="flex justify-between pt-2 border-t border-indigo-200">
                  <span class="font-semibold text-slate-900">Total</span>
                  <span class="text-lg font-bold text-indigo-600">{clp(Number(detail.total || 0))}</span>
                </div>
              </div>
            </div>

            <!-- Notas con color -->
            {#if detail.notes}
              {@const { user, system } = parseNotes(detail.notes)}
              
              {#if user.length > 0}
                <div class="pt-4 border-t border-amber-200">
                  <div class="flex items-center gap-2 mb-2">
                    <svg class="h-3.5 w-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <p class="text-[10px] font-semibold uppercase tracking-wider text-amber-700">Datos de retiro</p>
                  </div>
                  <div class="text-sm text-slate-700 bg-amber-50/50 border border-amber-100 rounded-lg p-3 space-y-1">
                    {#each user as line}
                      <p class="leading-relaxed">{line}</p>
                    {/each}
                  </div>
                </div>
              {/if}

              {#if system.length > 0}
                <div class="pt-4 border-t border-blue-200">
                  <div class="flex items-center gap-2 mb-2">
                    <svg class="h-3.5 w-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p class="text-[10px] font-semibold uppercase tracking-wider text-blue-700">Información de pago</p>
                  </div>
                  <div class="space-y-1.5">
                    {#each system as line}
                      <code class="block text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-100 px-2 py-1.5 rounded">{line}</code>
                    {/each}
                  </div>
                </div>
              {/if}
            {/if}
          </div>
        {/if}
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>
