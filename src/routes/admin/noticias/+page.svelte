<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminListNewsImages,
    adminCreateNewsImage,
    adminDeleteNewsImage,
    adminPatchNewsImage,
    type AdminNewsImage
  } from '$lib/api.admin';
  import { toastError, toastSuccess } from '$lib/ui/toast';

  let loading = true;
  let saving = false;
  let items: AdminNewsImage[] = [];

  let title = '';
  let caption = '';
  let order: string = ''; // string en el form
  let is_active = true;
  let file: File | null = null;
  let previewUrl = '';

  let deletingIds = new Set<number>();
  let togglingIds = new Set<number>(); // ids que se están activando/ocultando

  onMount(load);

  async function load() {
    loading = true;
    try {
      items = await adminListNewsImages();
    } catch (e: any) {
      toastError(String(e?.message ?? e));
      items = [];
    } finally {
      loading = false;
    }
  }

  function handleFileChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const f = input.files?.[0] ?? null;
    file = f;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = f ? URL.createObjectURL(f) : '';
  }

  async function onSubmit() {
    if (!file) {
      toastError('Selecciona una imagen para la noticia.');
      return;
    }
    if (saving) return;

    saving = true;
    try {
      const created = await adminCreateNewsImage({
        title: title.trim() || undefined,
        caption: caption.trim() || undefined,
        file,
        is_active,
        order: order === '' ? undefined : Number(order)
      });

      items = [created, ...items];
      toastSuccess('Noticia agregada');

      // reset form
      title = '';
      caption = '';
      order = '';
      is_active = true;
      file = null;
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = '';
      }
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      saving = false;
    }
  }

  async function remove(item: AdminNewsImage) {
    if (!confirm(`¿Eliminar esta noticia (#${item.id})?`)) return;
    const next = new Set(deletingIds);
    next.add(item.id);
    deletingIds = next;
    try {
      await adminDeleteNewsImage(item.id);
      items = items.filter((x) => x.id !== item.id);
      toastSuccess('Noticia eliminada');
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      const n2 = new Set(deletingIds);
      n2.delete(item.id);
      deletingIds = n2;
    }
  }

  async function toggleActive(item: AdminNewsImage) {
    const target = !item.is_active;
    const set = new Set(togglingIds);
    set.add(item.id);
    togglingIds = set;

    try {
      const updated = await adminPatchNewsImage(item.id, { is_active: target });
      items = items.map((x) => (x.id === item.id ? updated : x));
      toastSuccess(target ? 'Noticia activada' : 'Noticia ocultada');
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      const set2 = new Set(togglingIds);
      set2.delete(item.id);
      togglingIds = set2;
    }
  }

  function fmtDate(d: string) {
    try {
      return new Date(d).toLocaleString('es-CL', {
        dateStyle: 'short',
        timeStyle: 'short'
      });
    } catch {
      return d;
    }
  }
</script>

<section class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-purple-50/30 to-violet-50/20"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-transparent"></div>
  
  <div class="mx-auto max-w-6xl px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-purple-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
            </span>
            Gestión de Noticias
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Noticias e Imágenes
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Gestiona las novedades, rifas y productos destacados que se mostrarán en la sección <span class="font-semibold text-purple-300">/noticias</span> del sitio público.
          </p>
        </div>

        <div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20">
          <div class="text-xs text-slate-300 mb-0.5">Total Noticias</div>
          <div class="text-2xl font-bold text-white">{items.length}</div>
        </div>
      </div>
    </header>

  <!-- PREMIUM CREATE FORM -->
  <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-purple-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5">
    <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-100/40 via-violet-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
    
    <div class="relative mb-6">
      <div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-purple-500/30 mb-3">
        <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
        </svg>
        Nueva Noticia
      </div>
      <h2 class="text-xl font-bold text-slate-900">Agregar noticia</h2>
      <p class="text-sm text-slate-600 mt-1">
        Publica novedades, rifas y productos destacados con imagen y descripción.
      </p>
    </div>

    <form class="relative grid gap-6 md:grid-cols-2" on:submit|preventDefault={onSubmit}>
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-2">
            Título de la noticia
          </label>
          <input
            class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md"
            placeholder="Ej: Rifa cocina a leña invierno"
            bind:value={title}
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-slate-700 mb-2">
            Descripción breve (opcional)
          </label>
          <textarea
            class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all resize-none focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md"
            rows="3"
            placeholder="Participa en la rifa comprando desde el 1 al 30 de agosto…"
            bind:value={caption}
          ></textarea>
        </div>

        <div>
          <label class="block text-xs font-medium text-slate-700 mb-2">
            Orden de visualización
          </label>
          <input
            type="number"
            min="0"
            class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 focus:shadow-md"
            bind:value={order}
          />
          <p class="mt-2 text-xs text-slate-500">
            Números menores aparecen primero en el sitio.
          </p>
        </div>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-2">
            Imagen de la noticia
          </label>
          <div class="relative">
            <input
              type="file"
              accept="image/*"
              on:change={handleFileChange}
              class="block w-full text-sm text-slate-600 
                     file:mr-4 file:py-3 file:px-4 
                     file:rounded-2xl file:border-0 
                     file:text-sm file:font-semibold
                     file:bg-gradient-to-r file:from-purple-500 file:to-violet-500 
                     file:text-white file:shadow-md
                     hover:file:shadow-lg hover:file:scale-[1.02]
                     file:transition-all file:duration-200
                     file:cursor-pointer"
            />
          </div>
          <p class="mt-2 text-xs text-slate-500">
            JPG o PNG. Ideal: 1200×900 px.
          </p>
        </div>

        {#if previewUrl}
          <div class="rounded-2xl overflow-hidden border-2 border-purple-200 bg-slate-50 shadow-lg">
            <img src={previewUrl} alt="Vista previa" class="w-full h-48 object-cover" />
          </div>
        {/if}

        <div class="pt-2">
          <button
            type="submit"
            class="group relative inline-flex items-center justify-center gap-2 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
            disabled={saving}
          >
            <div class="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            {#if saving}
              <svg class="relative h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
              </svg>
              <span class="relative">Guardando noticia…</span>
            {:else}
              <svg class="relative h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
              </svg>
              <span class="relative">Publicar Noticia</span>
            {/if}
          </button>
        </div>
      </div>
    </form>
  </div>

  <!-- PREMIUM NEWS GRID -->
  <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5">
    <div class="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-transparent to-violet-50/20 pointer-events-none"></div>
    
    <div class="relative mb-6">
      <h2 class="text-lg font-bold text-slate-900">Noticias publicadas</h2>
      <p class="text-sm text-slate-600 mt-1">Gestiona las noticias activas y archivadas.</p>
    </div>

    {#if loading}
      <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each Array(6) as _}
          <div class="h-64 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 animate-pulse" />
        {/each}
      </div>
    {:else if !items.length}
      <div class="relative text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50">
        <svg class="mx-auto h-12 w-12 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        <p class="text-sm font-medium text-slate-700">No hay noticias publicadas</p>
        <p class="text-xs text-slate-500 mt-1">Agrega la primera usando el formulario de arriba</p>
      </div>
    {:else}
      <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each items as it}
          <article class="group relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-500 hover:-translate-y-1">
            <!-- Premium Image -->
            <div class="relative aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-50 overflow-hidden">
              <img
                src={it.image}
                alt={it.title || 'Noticia'}
                class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <!-- Delete Button -->
              <button
                type="button"
                class="absolute top-3 right-3 inline-flex items-center justify-center h-8 w-8 rounded-xl bg-black/60 backdrop-blur-sm text-white hover:bg-rose-600 active:scale-95 disabled:opacity-60 transition-all duration-200 shadow-lg"
                on:click={() => remove(it)}
                disabled={deletingIds.has(it.id)}
                title="Eliminar noticia"
              >
                {#if deletingIds.has(it.id)}
                  <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                    <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                {:else}
                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                {/if}
              </button>
            </div>

            <!-- Premium Content -->
            <div class="p-5 space-y-3 bg-gradient-to-b from-white to-slate-50/30">
              {#if it.title}
                <h3 class="text-base font-semibold text-slate-900 truncate group-hover:text-purple-700 transition-colors">
                  {it.title}
                </h3>
              {/if}
              {#if it.caption}
                <p class="text-sm text-slate-600 line-clamp-2">
                  {it.caption}
                </p>
              {/if}
              
              <!-- Meta Info -->
              <div class="flex items-center gap-2 text-xs text-slate-500">
                <span class="inline-flex items-center gap-1">
                  <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
                  </svg>
                  {fmtDate(it.created_at)}
                </span>
                <span class="text-slate-400">•</span>
                <span>#{it.id}</span>
              </div>

              <!-- Status & Actions -->
              <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  {#if it.is_active}
                    <span class="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
                      <span class="h-1.5 w-1.5 rounded-full bg-white"></span>
                      Activa
                    </span>
                  {:else}
                    <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                      <span class="h-1.5 w-1.5 rounded-full bg-slate-500"></span>
                      Oculta
                    </span>
                  {/if}
                </div>

                <button
                  type="button"
                  class={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium shadow-sm transition-all duration-200 active:scale-95 ${
                    it.is_active
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-md'
                  }`}
                  on:click={() => toggleActive(it)}
                  disabled={togglingIds.has(it.id) || deletingIds.has(it.id)}
                >
                  {#if togglingIds.has(it.id)}
                    <svg class="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                      <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                    </svg>
                  {:else if it.is_active}
                    <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                    Ocultar
                  {:else}
                    <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Activar
                  {/if}
                </button>
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </div>
  </div>
</section>


