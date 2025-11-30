<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminListContactMessages,
    adminUpdateContactMessage,
    type AdminContactMessage,
    type ContactStatus
  } from '$lib/api';

  let loading = true;
  let saving = false;
  let error = '';
  let items: AdminContactMessage[] = [];

  // selección
  let selected: AdminContactMessage | null = null;
  let replyText = '';

  // filtros
  let filter: ContactStatus | 'all' = 'pending';
  let search = '';

  // paginación
  const PAGE_SIZE = 10;
  let currentPage = 1;

  async function loadItems() {
    loading = true;
    error = '';
    try {
      const data = await adminListContactMessages();
      // orden más nuevo primero
      items = [...data].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    } catch (e) {
      console.error(e);
      error = 'No se pudieron cargar los reclamos.';
    } finally {
      loading = false;
    }
  }

  onMount(loadItems);

  function selectRow(item: AdminContactMessage) {
    selected = item;
    replyText = item.admin_reply ?? '';
  }

  function shortDate(d: string | null) {
    if (!d) return '-';
    return d.replace('T', ' ').slice(0, 16);
  }

  function statusLabel(s: ContactStatus) {
    if (s === 'pending') return 'Pendiente';
    if (s === 'answered') return 'Respondido';
    return 'Cerrado';
  }

  const badgeClasses = (s: ContactStatus) => {
    if (s === 'pending') return 'bg-amber-100 text-amber-800 ring-amber-200';
    if (s === 'answered') return 'bg-green-100 text-green-800 ring-green-200';
    return 'bg-slate-100 text-slate-700 ring-slate-200';
  };

  // === Derivados: contadores, filtro, paginación ===
  $: countPending = items.filter((i) => i.status === 'pending').length;
  $: countAnswered = items.filter((i) => i.status === 'answered').length;
  $: countClosed = items.filter((i) => i.status === 'closed').length;
  $: totalCount = items.length;

  $: filteredItems = items.filter((i) => {
    if (filter !== 'all' && i.status !== filter) return false;

    const q = search.trim().toLowerCase();
    if (!q) return true;

    return (
      i.name.toLowerCase().includes(q) ||
      i.email.toLowerCase().includes(q) ||
      (i.subject || '').toLowerCase().includes(q) ||
      (i.message || '').toLowerCase().includes(q)
    );
  });

  $: totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));

  // reiniciar página cuando cambien filtros o datos
  $: resetKey = `${filter}-${search}-${filteredItems.length}`;
  $: if (resetKey) {
    currentPage = 1;
  }

  $: paginatedItems = filteredItems.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
  }

  // === Guardar respuesta ===
async function saveReply() {
  if (!selected) return;
  saving = true;
  error = '';
  try {
    const newStatus: ContactStatus =
      replyText.trim() && selected.status === 'pending'
        ? 'answered'
        : (selected.status as ContactStatus);

    const updated = await adminUpdateContactMessage(selected.id, {
      admin_reply: replyText.trim(),
      status: newStatus
    });

    // actualizar lista
    const idx = items.findIndex((x) => x.id === updated.id);
    if (idx !== -1) {
      items = [
        ...items.slice(0, idx),
        updated,
        ...items.slice(idx + 1)
      ];
    }

    // si ya no calza con el filtro actual, cerramos el panel
    if (filter !== 'all' && updated.status !== filter) {
      selected = null;
      replyText = '';
    } else {
      selected = updated;
    }
  } catch (e) {
    console.error(e);
    error = 'No se pudo guardar la respuesta.';
  } finally {
    saving = false;
  }
}

</script>

<main class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-rose-50/30 to-pink-50/20"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/20 via-transparent to-transparent"></div>
  
  <section class="max-w-6xl mx-auto px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-rose-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-rose-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-400"></span>
            </span>
            Gestión de Contactos
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Reclamos y Opiniones
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Gestiona los mensajes enviados desde el formulario de contacto y responde a tus clientes de forma eficiente.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
          <div class="flex items-center gap-2">
            <label class="text-xs font-medium text-slate-300">Filtrar:</label>
            <select
              bind:value={filter}
              class="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-slate-900 text-sm px-4 py-2 ring-1 ring-white/10
                     focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition-all"
            >
              <option value="pending">Pendientes</option>
              <option value="answered">Respondidos</option>
              <option value="closed">Cerrados</option>
              <option value="all">Todos</option>
            </select>
          </div>

          <div class="relative">
            <input
              type="search"
              placeholder="Buscar mensajes..."
              bind:value={search}
              class="w-full sm:w-64 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-slate-300 pl-10 pr-4 py-2 text-sm ring-1 ring-white/10
                     focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-rose-400 transition-all"
            />
            <span class="absolute left-3 top-2.5 text-slate-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="2" />
                <path d="m16 16 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- PREMIUM STATS CARDS -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
        <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
        <div class="relative">
          <div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 mb-3 shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
            </svg>
          </div>
          <p class="text-xs font-medium text-slate-600 mb-1">Pendientes</p>
          <p class="text-2xl font-bold text-slate-900">{countPending}</p>
        </div>
      </div>
      <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-emerald-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
        <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
        <div class="relative">
          <div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-3 shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <p class="text-xs font-medium text-slate-600 mb-1">Respondidos</p>
          <p class="text-2xl font-bold text-slate-900">{countAnswered}</p>
        </div>
      </div>
      <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
        <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
        <div class="relative">
          <div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 mb-3 shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
          </div>
          <p class="text-xs font-medium text-slate-600 mb-1">Cerrados</p>
          <p class="text-2xl font-bold text-slate-900">{countClosed}</p>
        </div>
      </div>
      <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-rose-50/20 to-white backdrop-blur-xl p-5 shadow-xl shadow-slate-900/5 hover:shadow-2xl transition-all duration-300">
        <div class="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-rose-100/30 to-transparent rounded-full blur-2xl pointer-events-none"></div>
        <div class="relative">
          <div class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 mb-3 shadow-lg">
            <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
            </svg>
          </div>
          <p class="text-xs font-medium text-slate-600 mb-1">Total</p>
          <p class="text-2xl font-bold text-slate-900">{totalCount}</p>
        </div>
      </div>
    </div>

    {#if error}
      <div class="rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm px-3 py-2">
        {error}
      </div>
    {/if}

    <div class="grid lg:grid-cols-5 gap-6 items-start">
      <!-- PREMIUM TABLE -->
      <div class="lg:col-span-3 relative overflow-hidden rounded-3xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-900/5 flex flex-col">
        <div class="px-6 py-4 border-b border-slate-200/50 flex items-center justify-between bg-gradient-to-r from-slate-50/50 to-transparent">
          <h2 class="text-base font-bold text-slate-900">Mensajes de Contacto</h2>
          {#if loading}
            <span class="text-xs text-slate-400">Cargando…</span>
          {:else}
            <span class="text-xs text-slate-500 font-medium">
              {paginatedItems.length} de {filteredItems.length}
            </span>
          {/if}
        </div>

        <div class="overflow-x-auto max-h-[520px]">
          <table class="min-w-full text-xs md:text-sm">
            <thead class="bg-slate-50 border-b border-slate-100 sticky top-0 z-10">
              <tr class="text-left text-[11px] md:text-xs text-slate-500 uppercase tracking-wide">
                <th class="px-3 py-2">Nombre</th>
                <th class="px-3 py-2">Email</th>
                <th class="px-3 py-2">Asunto</th>
                <th class="px-3 py-2">Fecha</th>
                <th class="px-3 py-2">Estado</th>
                <th class="px-3 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {#if loading}
                {#each Array(5) as _, i}
                  <tr class="border-b border-slate-100">
                    <td class="px-3 py-3" colspan="6">
                      <div class="animate-pulse h-3 rounded bg-slate-100 max-w-[80%] mb-2"></div>
                      <div class="animate-pulse h-3 rounded bg-slate-100 max-w-[40%]"></div>
                    </td>
                  </tr>
                {/each}
              {:else if paginatedItems.length === 0}
                <tr>
                  <td colspan="6" class="px-3 py-6 text-center text-xs text-slate-400">
                    No se encontraron mensajes con el filtro actual.
                  </td>
                </tr>
              {:else}
                {#each paginatedItems as item}
                  <tr
                    class="border-b last:border-b-0 border-slate-100 hover:bg-gradient-to-r hover:from-rose-50/50 hover:to-transparent cursor-pointer transition-all duration-200"
                    on:click={() => selectRow(item)}
                  >
                    <td class="px-3 py-2 whitespace-nowrap">
                      <div class="font-medium text-slate-800">{item.name}</div>
                      {#if item.phone}
                        <div class="text-[11px] text-slate-400">{item.phone}</div>
                      {/if}
                    </td>
                    <td class="px-3 py-2 whitespace-nowrap text-slate-600">
                      {item.email}
                    </td>
                    <td class="px-3 py-2">
                      <div class="max-w-[180px] truncate">{item.subject || 'Sin asunto'}</div>
                      <div class="text-[11px] text-slate-400 max-w-[220px] truncate">
                        {item.message}
                      </div>
                    </td>
                    <td class="px-3 py-2 whitespace-nowrap text-slate-500">
                      {shortDate(item.created_at)}
                    </td>
                    <td class="px-3 py-2">
                      <span
                        class={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${badgeClasses(
                          item.status
                        )}`}
                      >
                        {statusLabel(item.status)}
                      </span>
                    </td>
                    <td class="px-3 py-2 text-right">
                      <button
                        type="button"
                        class="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
                      >
                        <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                {/each}
              {/if}
            </tbody>
          </table>
        </div>

        <!-- Paginación -->
        {#if !loading && totalPages > 1}
          <div class="border-t border-slate-100 px-4 py-2 flex items-center justify-between text-[11px]">
            <span class="text-slate-400">
              Página {currentPage} de {totalPages}
            </span>
            <div class="flex items-center gap-1">
              <button
                type="button"
                on:click={() => goToPage(currentPage - 1)}
                class="px-2 py-1 rounded-full border border-slate-200 text-slate-600 text-[11px]
                       disabled:opacity-40 disabled:cursor-not-allowed bg-white hover:bg-slate-50"
                disabled={currentPage === 1}
              >
                ←
              </button>

              {#each Array(totalPages) as _, i}
                {#if totalPages <= 6 || i + 1 === 1 || i + 1 === totalPages || Math.abs(i + 1 - currentPage) <= 1}
                  <button
                    type="button"
                    on:click={() => goToPage(i + 1)}
                    class={`px-2 py-1 rounded-full border text-[11px] ${
                      currentPage === i + 1
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {i + 1}
                  </button>
                {:else if Math.abs(i + 1 - currentPage) === 2}
                  <span class="px-1 text-slate-400">…</span>
                {/if}
              {/each}

              <button
                type="button"
                on:click={() => goToPage(currentPage + 1)}
                class="px-2 py-1 rounded-full border border-slate-200 text-slate-600 text-[11px]
                       disabled:opacity-40 disabled:cursor-not-allowed bg-white hover:bg-slate-50"
                disabled={currentPage === totalPages}
              >
                →
              </button>
            </div>
          </div>
        {/if}
      </div>

      <!-- PREMIUM DETAIL PANEL -->
      <div class="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-rose-50/20 to-white backdrop-blur-xl shadow-xl shadow-slate-900/5 p-6">
        {#if selected}
          <header class="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-slate-200/50">
            <div class="flex-1">
              <h2 class="text-base font-bold text-slate-900 mb-2">
                {selected.subject || 'Sin asunto'}
              </h2>
              <div class="flex items-center gap-2 text-sm text-slate-600">
                <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                </svg>
                <span class="font-medium">{selected.name}</span>
              </div>
              <div class="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {selected.email}
              </div>
            </div>
            <span
              class={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${badgeClasses(
                selected.status
              )}`}
            >
              {statusLabel(selected.status)}
            </span>
          </header>

          <div class="mb-5">
            <p class="text-xs uppercase font-semibold text-slate-500 mb-2">Mensaje del cliente</p>
            <div class="rounded-2xl bg-gradient-to-br from-slate-50 to-slate-50/50 border border-slate-200 px-4 py-3 text-sm text-slate-700 whitespace-pre-line shadow-sm">
              {selected.message}
            </div>
            <div class="flex items-center gap-1 mt-2 text-xs text-slate-500">
              <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
              </svg>
              <span>{shortDate(selected.created_at)}</span>
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-xs font-semibold text-slate-700">
              Tu respuesta
            </label>
            <textarea
              rows="6"
              bind:value={replyText}
              class="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-sm shadow-sm transition-all
                     focus:outline-none focus:ring-4 focus:ring-rose-500/20 focus:border-rose-500 focus:shadow-md"
              placeholder="Escribe la respuesta que se enviará al correo del cliente..."
            ></textarea>
            {#if selected.replied_at}
              <p class="text-[11px] text-slate-400">
                Última respuesta enviada el {shortDate(selected.replied_at)}
              </p>
            {/if}
          </div>

          <div class="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-slate-200/50">
            <button
              type="button"
              on:click={() => { selected = null; replyText = ''; }}
              class="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              Volver
            </button>

            <button
              type="button"
              on:click={saveReply}
              class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/30 hover:shadow-xl hover:shadow-rose-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
              disabled={saving}
            >
              <div class="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {#if saving}
                <svg class="relative h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
                </svg>
                <span class="relative">Guardando...</span>
              {:else}
                <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
                <span class="relative">Enviar Respuesta</span>
              {/if}
            </button>
          </div>
        {:else}
          <div class="h-full flex flex-col items-center justify-center text-center py-16">
            <div class="rounded-full bg-gradient-to-br from-rose-100 to-pink-100 p-6 mb-4">
              <svg class="h-12 w-12 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <p class="text-base font-semibold text-slate-700 mb-2">Selecciona un mensaje</p>
            <p class="text-sm text-slate-500 max-w-xs">
              Haz clic en cualquier mensaje de la tabla para ver los detalles y responder al cliente.
            </p>
          </div>
        {/if}
      </div>
    </div>
  </section>
</main>

