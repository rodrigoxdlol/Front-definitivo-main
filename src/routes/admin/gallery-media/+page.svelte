<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminListGalleryImages,
    adminCreateGalleryImage,
    adminPatchGalleryImage,
    adminDeleteGalleryImage,
    adminReorderGalleryImages
  } from '$lib/api.admin';
  import { toastSuccess, toastError } from '$lib/ui/toast';

  // ---------- Estado ----------
  let items: any[] = [];
  let loading = true;

  // formulario creación
  let file: File | null = null;
  let preview: string | null = null;
  let title = '';
  let caption = '';
  let order = 0;
  let creating = false;

  // busy por acción
  let busyToggle = new Set<number>();
  let busyPatch = new Set<number>();
  let busyDelete = new Set<number>();
  let busyOrder = false;

  const MAX_MB = 10;

  onMount(load);

  async function load() {
    loading = true;
    try {
      const data = await adminListGalleryImages();
      items = (data || []).map((it: any) => ({
        ...it,
        title: it.title ?? '',
        caption: it.caption ?? '',
        order: Number.isFinite(it.order) ? it.order : 0
      }));
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      loading = false;
    }
  }

  // ---------- Crear ----------
  function pickFile(f: File) {
    if (!/^image\//.test(f.type)) {
      toastError('El archivo debe ser una imagen');
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      toastError(`Máximo ${MAX_MB} MB`);
      return;
    }
    file = f;
    if (preview) URL.revokeObjectURL(preview);
    preview = URL.createObjectURL(f);
  }

  function onPick(e: Event) {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    if (!f) return;
    pickFile(f);
    input.value = '';
  }

  function clearPick() {
    file = null;
    if (preview) URL.revokeObjectURL(preview);
    preview = null;
  }

  async function upload() {
    if (!file) {
      toastError('Selecciona una imagen');
      return;
    }
    creating = true;
    try {
      await adminCreateGalleryImage({ file, title, caption, order });
      toastSuccess('Imagen subida');
      clearPick();
      title = '';
      caption = '';
      order = 0;
      await load();
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      creating = false;
    }
  }

  // ---------- Toggle activo ----------
  async function toggleActive(it: any) {
    const id = it.id;
    const prev = it.is_active;
    updateLocal(id, { is_active: !prev });
    busyToggle = new Set(busyToggle).add(id);
    try {
      await adminPatchGalleryImage(id, { is_active: !prev });
    } catch (e: any) {
      updateLocal(id, { is_active: prev });
      toastError(String(e?.message ?? e));
    } finally {
      busyToggle.delete(id);
      busyToggle = new Set(busyToggle);
    }
  }

  // ---------- Patch con debounce ----------
  function debounce<T extends (...a: any[]) => any>(fn: T, ms = 600) {
    let t: ReturnType<typeof setTimeout> | null = null;
    return (...args: Parameters<T>) => {
      if (t) clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }

  const saveFieldDebounced = debounce(async (id: number, patch: any) => {
    busyPatch = new Set(busyPatch).add(id);
    try {
      await adminPatchGalleryImage(id, patch);
    } catch (e: any) {
      toastError(String(e?.message ?? e));
      await load();
    } finally {
      busyPatch.delete(id);
      busyPatch = new Set(busyPatch);
    }
  }, 500);

  function onEdit(id: number, field: 'title' | 'caption', value: string) {
    updateLocal(id, { [field]: value });
    saveFieldDebounced(id, { [field]: value });
  }

  // ---------- Eliminar ----------
  async function remove(it: any) {
    const id = it.id;
    if (!confirm('¿Eliminar esta imagen de la galería?')) return;
    busyDelete = new Set(busyDelete).add(id);
    try {
      await adminDeleteGalleryImage(id);
      items = items.filter((x) => x.id !== id);
      toastSuccess('Imagen eliminada');
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      busyDelete.delete(id);
      busyDelete = new Set(busyDelete);
    }
  }

  // ---------- Guardar orden ----------
  async function saveOrders() {
    if (!items.length) return;
    busyOrder = true;
    try {
      const payload = items.map((x: any, i: number) => ({
        id: x.id,
        order: Number.isFinite(x.order) ? Number(x.order) : i
      }));
      await adminReorderGalleryImages(payload);
      toastSuccess('Orden guardado');
      await load();
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      busyOrder = false;
    }
  }

  function updateLocal(id: number, patch: any) {
    items = items.map((x) => (x.id === id ? { ...x, ...patch } : x));
  }

  // derivados para header
  $: totalImages = items.length;
  $: activeImages = items.filter((x) => x.is_active).length;
</script>

<section class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent"></div>
  
  <div class="mx-auto max-w-7xl px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-blue-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
            </span>
            Galería de Imágenes
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Imágenes de Galería
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Gestiona las imágenes de la sección de galería con control total sobre títulos, descripciones, orden y estado.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20">
            <div class="text-xs text-slate-300 mb-0.5">Imágenes Activas</div>
            <div class="text-2xl font-bold text-white">{activeImages}<span class="text-sm text-slate-400">/{totalImages}</span></div>
          </div>
          
          <button
            type="button"
            on:click={load}
            class="rounded-2xl bg-white/10 backdrop-blur-xl px-4 py-3 ring-1 ring-white/20 hover:bg-white/20 active:scale-95 disabled:opacity-60 transition-all duration-200"
            disabled={loading}
            title="Actualizar datos"
          >
            {#if loading}
              <svg class="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
              </svg>
            {:else}
              <svg class="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                <path d="M5 12a7 7 0 0 1 11.95-4.95L19 4m-1 5v-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M19 12a7 7 0 0 1-11.95 4.95L5 20m1-5v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            {/if}
          </button>
        </div>
      </div>
    </header>

  <!-- PREMIUM CREATE FORM -->
  <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-blue-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5">
    <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/40 via-indigo-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
    
    <div class="relative flex items-start justify-between gap-4 mb-6">
      <div>
        <div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/30 mb-3">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
          </svg>
          Nueva Imagen Galería
        </div>
        <h2 class="text-xl font-bold text-slate-900">Agregar a la galería</h2>
        <p class="text-sm text-slate-600 mt-1">
          Sube una imagen y define el texto que se mostrará junto a ella.
        </p>
      </div>
    </div>

    <div class="relative grid sm:grid-cols-5 gap-4 items-start">
      <!-- Premium Image Upload -->
      <div class="sm:col-span-2">
        <span class="block text-xs font-medium text-slate-700 mb-2">Imagen de galería</span>

        <label class="group inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 cursor-pointer hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-md group-hover:shadow-lg transition-shadow">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14m0-14L8 9m4-4 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span>Seleccionar imagen</span>
          <input type="file" accept="image/*" class="sr-only" on:change={onPick} />
        </label>

        <p class="mt-2 text-[11px] text-slate-500">
          Formatos: JPG, PNG. Máx {MAX_MB}MB.
        </p>

        {#if preview}
          <div class="mt-3 flex items-center gap-3">
            <img src={preview} alt="preview" class="h-16 w-16 rounded-2xl object-cover ring-2 ring-blue-200 shadow-md" />
            <button type="button" class="text-xs font-medium text-rose-600 hover:text-rose-700 hover:underline transition" on:click={clearPick}>
              Quitar imagen
            </button>
          </div>
        {/if}
      </div>

      <!-- Title -->
      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Título</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md"
          placeholder="Ej: Foto del taller"
          bind:value={title}
        />
      </label>

      <!-- Caption -->
      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Descripción</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md"
          placeholder="Texto breve"
          bind:value={caption}
        />
      </label>

      <!-- Order -->
      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Orden</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:shadow-md"
          type="number"
          min="0"
          bind:value={order}
        />
        <p class="mt-2 text-[11px] text-slate-500">
          Menor número = primera posición
        </p>
      </label>
    </div>

    <div class="relative mt-6 flex justify-end">
      <button
        type="button"
        on:click={upload}
        disabled={creating}
        class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        {#if creating}
          <svg class="relative h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
          </svg>
          <span class="relative">Subiendo imagen…</span>
        {:else}
          <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
          </svg>
          <span class="relative">Guardar Imagen</span>
        {/if}
      </button>
    </div>
  </div>

  <!-- Grid de imágenes -->
  <div class="space-y-4">
    {#if loading}
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each Array(3) as _}
          <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div class="h-40 rounded-xl bg-slate-100 animate-pulse"></div>
            <div class="h-3 rounded bg-slate-100 animate-pulse"></div>
            <div class="h-3 rounded bg-slate-100 animate-pulse w-2/3"></div>
          </div>
        {/each}
      </div>
    {:else if !items.length}
      <div
        class="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 px-4 py-10 text-center text-sm text-slate-500"
      >
        Aún no has agregado imágenes a la galería. Sube una imagen con el formulario superior para comenzar.
      </div>
    {:else}
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each items as it (it.id)}
          <div class="group relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-500 hover:-translate-y-1">
            <div class="relative h-52 bg-gradient-to-br from-slate-100 to-slate-50 overflow-hidden">
              <img
                src={it.image}
                alt={it.title}
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div class="absolute top-3 left-3 flex flex-col gap-2">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/50 shadow-lg">
                  <svg class="h-3.5 w-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                  Orden #{it.order}
                </span>
                {#if !it.is_active}
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 ring-1 ring-white/20 shadow-lg">
                    <span class="h-1.5 w-1.5 rounded-full bg-red-400"></span>
                    Inactiva
                  </span>
                {/if}
              </div>
            </div>

            <div class="p-5 space-y-4 bg-gradient-to-b from-white to-slate-50/30">
              <label class="block">
                <span class="block text-xs font-medium text-slate-700 mb-2">Título de la imagen</span>
                <input
                  class="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-medium shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                  bind:value={it.title}
                  on:input={(e: any) => onEdit(it.id, 'title', e.target.value)}
                  placeholder="Título"
                />
              </label>

              <label class="block">
                <span class="block text-xs font-medium text-slate-700 mb-2">Descripción</span>
                <input
                  class="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                  bind:value={it.caption}
                  on:input={(e: any) => onEdit(it.id, 'caption', e.target.value)}
                  placeholder="Descripción"
                />
              </label>

              <div class="flex items-center justify-between gap-3 pt-2">
                <!-- Premium Toggle -->
                <label class="inline-flex flex-col items-start gap-1 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={it.is_active}
                    on:change={() => toggleActive(it)}
                    class="peer sr-only"
                    disabled={busyToggle.has(it.id)}
                  />
                  <div class="relative inline-flex h-6 w-11 items-center rounded-full ring-2 ring-slate-200 bg-slate-300 peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-indigo-500 peer-checked:ring-blue-400/30 transition-all duration-300">
                    <span class="absolute left-0.5 h-5 w-5 rounded-full bg-white shadow-md transform-gpu transition-all duration-300 peer-checked:translate-x-5"></span>
                  </div>
                  <span class="text-[10px] font-medium {it.is_active ? 'text-blue-600' : 'text-slate-500'}">
                    {#if busyToggle.has(it.id)}
                      <svg class="mx-auto h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                        <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                      </svg>
                    {:else}
                      {it.is_active ? 'Activo' : 'Inactivo'}
                    {/if}
                  </span>
                </label>

                <div class="flex items-center gap-2">
                  <label class="flex items-center gap-2">
                    <span class="text-xs font-medium text-slate-600">Orden:</span>
                    <input
                      class="w-20 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-center shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                      type="number"
                      bind:value={it.order}
                      min="0"
                    />
                  </label>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 text-white px-3 py-2 text-xs font-medium shadow-md hover:bg-rose-700 hover:shadow-lg active:scale-95 disabled:opacity-60 transition-all duration-200"
                    on:click={() => remove(it)}
                    disabled={busyDelete.has(it.id)}
                  >
                    {#if busyDelete.has(it.id)}
                      <svg class="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                        <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                      </svg>
                      Eliminando…
                    {:else}
                      <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                      </svg>
                      Eliminar
                    {/if}
                  </button>
                </div>
              </div>

              {#if busyPatch.has(it.id)}
                <div class="flex items-center gap-2 text-xs text-blue-600 pt-1">
                  <svg class="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                    <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                  <span class="font-medium">Guardando cambios…</span>
                </div>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <!-- PREMIUM SAVE ORDER BUTTON -->
  {#if items.length}
    <div class="mt-6 flex justify-end">
      <button
        type="button"
        class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
        on:click={saveOrders}
        disabled={busyOrder}
      >
        <div class="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        {#if busyOrder}
          <svg class="relative h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
          </svg>
          <span class="relative">Guardando orden…</span>
        {:else}
          <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/>
          </svg>
          <span class="relative">Guardar Orden</span>
        {/if}
      </button>
    </div>
  {/if}
  </div>
</section>



