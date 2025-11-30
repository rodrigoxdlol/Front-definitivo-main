<script lang="ts">
  import { onMount } from 'svelte';
  import {
    adminListProducts,
    adminCreateProduct,
    adminPatchProduct,
    adminUploadMainImage,
    adminUploadGallery,
    adminDeleteGallery,
    adminDeleteProduct,
    adminListCategories,
  } from '$lib/api.admin';
  import { toastError, toastSuccess } from '$lib/ui/toast';

  // ---------- Estado ----------
  let items: any[] = [];
  let creating = false;

  // busy por acción
  let busyToggle = new Set<number>();
  let busyMain = new Set<number>();
  let busyGal = new Set<number>();
  let busyDelImg = new Set<string>(); // `${productId}:${imageId}`
  let busyDelProd = new Set<number>();
  let busyStock = new Set<number>();  // para cambios de stock
  let busyPrice = new Set<number>();  // para cambios de precio

  // Límite para considerar "stock bajo" (solo para las badges visuales)
  const LOW_STOCK_LIMIT = 5;

  // categorías
  let categories: any[] = [];

  // formulario creación
  let form = {
    name: '',
    slug: '',
    description: '',
    price: 0,
    stock: 0,
    is_active: true,
    category_id: '' as string,
  };
  let createMainImage: File | null = null;
  let createPreview: string | null = null;

  const money = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
  const fmt = (n: unknown) => money.format(Number(n ?? 0) || 0);

  // ---------- Filtros / sort / paginación ----------
  let q = '';
  let status: 'all' | 'active' | 'inactive' = 'all';
  let minPrice: number | null = null;
  let maxPrice: number | null = null;
  let sort: 'name' | 'price-asc' | 'price-desc' | 'stock-desc' = 'name';

  let page = 1;
  let perPage = 10;

  // derivados
  let filtered: any[] = [];
  let paged: any[] = [];
  let total = 0;
  let totalPages = 1;

  onMount(async () => {
    await Promise.all([load(), loadCategories()]);
  });

  async function load() {
    try {
      const data = await adminListProducts();
      items = (data || []).map((p: any) => ({ ...p, images: p.images ?? [] }));
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    }
  }

  async function loadCategories() {
    try {
      categories = await adminListCategories();
    } catch (e: any) {
      toastError('No se pudieron cargar las categorías');
    }
  }

  // Recalcular vista cada vez que cambie algo relacionado
  $: {
    const needle = q.trim().toLowerCase();
    filtered = items
      .filter((p) => {
        if (status === 'active' && !p.is_active) return false;
        if (status === 'inactive' && p.is_active) return false;
        if (minPrice != null && Number(p.price) < minPrice) return false;
        if (maxPrice != null && Number(p.price) > maxPrice) return false;
        if (needle) {
          const hay = `${p.name ?? ''} ${p.slug ?? ''}`.toLowerCase();
          if (!hay.includes(needle)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === 'name') return String(a.name).localeCompare(String(b.name));
        if (sort === 'price-asc') return Number(a.price) - Number(b.price);
        if (sort === 'price-desc') return Number(b.price) - Number(a.price);
        if (sort === 'stock-desc') return Number(b.stock) - Number(a.stock);
        return 0;
      });

    total = filtered.length;
    totalPages = Math.max(1, Math.ceil(total / perPage));
    if (page > totalPages) page = totalPages;
    const start = (page - 1) * perPage;
    paged = filtered.slice(start, start + perPage);
  }

  function resetFilters() {
    q = '';
    status = 'all';
    minPrice = null;
    maxPrice = null;
    sort = 'name';
    page = 1;
  }

  // utils busy (Svelte requiere reasignación)
  const addBusy = (set: Set<any>, key: any) => new Set(set).add(key);
  function delBusy(set: Set<any>, key: any) {
    const s = new Set(set);
    s.delete(key);
    return s;
  }

  // crear
  function onPickCreateMain(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    createMainImage = file;
    if (createPreview) URL.revokeObjectURL(createPreview);
    createPreview = URL.createObjectURL(file);
    input.value = '';
  }
  function clearCreateMain() {
    createMainImage = null;
    if (createPreview) URL.revokeObjectURL(createPreview);
    createPreview = null;
  }

  async function create() {
    if (!form.name?.trim() || !form.slug?.trim()) {
      toastError('Completa Nombre y Slug');
      return;
    }
    creating = true;
    try {
      const catId = form.category_id ? Number(form.category_id) : null;

      const payload: any = {
        name: form.name,
        slug: form.slug,
        description: form.description || '',
        price: form.price,
        stock: form.stock,
        is_active: form.is_active,
        category_id: catId,
      };

      const product = await adminCreateProduct(payload);
      const id = product.id;

      if (createMainImage) {
        busyMain = addBusy(busyMain, id) as Set<number>;
        await adminUploadMainImage(id, createMainImage);
      }
      toastSuccess('Producto creado');
      form = {
        name: '',
        slug: '',
        description: '',
        price: 0,
        stock: 0,
        is_active: true,
        category_id: '',
      };
      clearCreateMain();
      await load();
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      creating = false;
      busyMain = new Set();
    }
  }

  // acciones por producto
  async function toggleActive(p: any) {
    const id = p.id;
    const prev = p.is_active;
    updateItem(id, (it) => ({ ...it, is_active: !prev }));
    busyToggle = addBusy(busyToggle, id) as Set<number>;
    try {
      await adminPatchProduct(id, { is_active: !prev });
      toastSuccess(`Producto ${prev ? 'desactivado' : 'activado'}`);
    } catch (e: any) {
      updateItem(id, (it) => ({ ...it, is_active: prev }));
      toastError(String(e?.message ?? e));
    } finally {
      busyToggle = delBusy(busyToggle, id);
    }
  }

  async function uploadMain(p: any, file?: File, ev?: Event) {
    if (!file) return;
    const id = p.id;
    busyMain = addBusy(busyMain, id) as Set<number>;
    try {
      await adminUploadMainImage(id, file);
      toastSuccess('Imagen principal actualizada');
      await load();
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      busyMain = delBusy(busyMain, id);
      if (ev) (ev.target as HTMLInputElement).value = '';
    }
  }

  async function addGallery(p: any, files?: FileList | File[], ev?: Event) {
    if (!files || !files[0]) return;
    const id = p.id;
    busyGal = addBusy(busyGal, id) as Set<number>;
    try {
      const list = Array.from(files as any);
      const optimistic = list.map((f) => ({ id: `tmp-${Math.random()}`, image: URL.createObjectURL(f) }));
      const prevImages = p.images ?? [];
      updateItem(id, (it) => ({ ...it, images: [...prevImages, ...optimistic] }));
      for (const f of list) await adminUploadGallery(id, f);
      optimistic.forEach((o) => URL.revokeObjectURL(o.image));
      await load();
      toastSuccess('Galería actualizada');
    } catch (e: any) {
      toastError(String(e?.message ?? e));
    } finally {
      busyGal = delBusy(busyGal, id);
      if (ev) (ev.target as HTMLInputElement).value = '';
    }
  }

  async function delGallery(p: any, img: any) {
    const pid = p.id;
    const key = `${pid}:${img.id}`;
    const prev = p.images ?? [];
    updateItem(pid, (it) => ({ ...it, images: prev.filter((g: any) => g.id !== img.id) }));
    busyDelImg = addBusy(busyDelImg, key) as Set<string>;
    try {
      await adminDeleteGallery(img.id);
      toastSuccess('Imagen eliminada');
    } catch (e: any) {
      updateItem(pid, (it) => ({ ...it, images: prev }));
      toastError(`No se pudo eliminar: ${String(e?.message ?? e)}`);
    } finally {
      busyDelImg = delBusy(busyDelImg, key);
    }
  }

  async function delProduct(p: any) {
    if (!confirm(`¿Eliminar "${p.name}"? Esta acción no se puede deshacer.`)) return;
    const id = p.id;
    busyDelProd = addBusy(busyDelProd, id) as Set<number>;
    try {
      await adminDeleteProduct(id);
      items = items.filter((x) => x.id !== id);
      toastSuccess('Producto eliminado');
    } catch (e: any) {
      console.error('Error eliminando producto:', e);
      const errorMsg = String(e?.message || e);
      if (errorMsg.includes('foreign key') || errorMsg.includes('referenced') || errorMsg.includes('constraint')) {
        toastError('No se puede eliminar: este producto está en pedidos existentes. Puedes desactivarlo en su lugar.');
      } else {
        toastError(`Error al eliminar: ${errorMsg.substring(0, 100)}`);
      }
    } finally {
      busyDelProd = delBusy(busyDelProd, id);
    }
  }

  function updateItem(id: number, updater: (it: any) => any) {
    items = items.map((it) => (it.id === id ? updater(it) : it));
  }

  async function changeCategory(p: any, categoryId: string) {
    const id = p.id;
    const prev = p.category?.id ?? null;
    const newId = categoryId ? Number(categoryId) : null;

    // optimista
    updateItem(id, (it) => ({
      ...it,
      category: categories.find((c) => c.id === newId) || null,
    }));

    try {
      await adminPatchProduct(id, { category_id: newId });
      toastSuccess('Categoría actualizada');
    } catch (e: any) {
      // revertir
      updateItem(id, (it) => ({
        ...it,
        category: categories.find((c) => c.id === prev) || null,
      }));
      toastError(String(e?.message ?? e));
    }
  }

  // 🔸 Cambiar stock desde la tarjeta
  async function changeStock(p: any, event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    let value = Number(input.value);

    if (!Number.isFinite(value) || value < 0) {
      toastError('El stock debe ser un número mayor o igual a 0');
      input.value = String(p.stock ?? 0);
      return;
    }

    const id = p.id;
    const prev = p.stock;

    // optimista
    updateItem(id, (it) => ({ ...it, stock: value }));
    busyStock = addBusy(busyStock, id) as Set<number>;

    try {
      await adminPatchProduct(id, { stock: value });
      toastSuccess('Stock actualizado');
    } catch (e: any) {
      // rollback
      updateItem(id, (it) => ({ ...it, stock: prev }));
      input.value = String(prev);
      toastError(String(e?.message ?? e));
    } finally {
      busyStock = delBusy(busyStock, id);
    }
  }

  // 🔸 Cambiar precio desde la tarjeta
  async function changePrice(p: any, event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    let value = Number(input.value);

    if (!Number.isFinite(value) || value < 0) {
      toastError('El precio debe ser un número mayor o igual a 0');
      input.value = String(p.price ?? 0);
      return;
    }

    const id = p.id;
    const prev = p.price;

    // optimista
    updateItem(id, (it) => ({ ...it, price: value }));
    busyPrice = addBusy(busyPrice, id) as Set<number>;

    try {
      await adminPatchProduct(id, { price: value });
      toastSuccess('Precio actualizado');
    } catch (e: any) {
      // rollback
      updateItem(id, (it) => ({ ...it, price: prev }));
      input.value = String(prev);
      toastError(String(e?.message ?? e));
    } finally {
      busyPrice = delBusy(busyPrice, id);
    }
  }

  function slugify(s: string) {
    return s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
</script>

<section class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/20"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-transparent"></div>
  
  <div class="mx-auto max-w-7xl px-4 py-8 space-y-8">
    <!-- PREMIUM HEADER -->
    <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-600/20 via-transparent to-transparent"></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
      
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div class="space-y-3">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-amber-200 ring-1 ring-white/20">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
            </span>
            Panel de Administración
          </div>
          <h1 class="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Gestión de Productos
          </h1>
          <p class="text-sm text-slate-300 max-w-2xl">
            Administra el catálogo completo de Cocinas Appel con control total sobre precios, inventario e imágenes.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="rounded-2xl bg-white/10 backdrop-blur-xl px-5 py-3 ring-1 ring-white/20">
            <div class="text-xs text-slate-300 mb-0.5">Total Productos</div>
            <div class="text-2xl font-bold text-white">{total}</div>
          </div>
        </div>
      </div>
    </header>

  <!-- PREMIUM FILTERS -->
  <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 backdrop-blur-2xl p-6 shadow-xl shadow-slate-900/5">
    <div class="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-transparent to-orange-50/30 pointer-events-none"></div>
    
    <div class="relative grid gap-4 md:grid-cols-5 md:items-end">
      <label class="md:col-span-2 group">
        <span class="block text-xs font-medium text-slate-700 mb-2">Buscar producto</span>
        <div class="relative">
          <input
            class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all
                   placeholder:text-slate-400
                   focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md"
            placeholder="Nombre o slug…"
            bind:value={q}
            on:input={() => (page = 1)}
          />
          <svg class="absolute right-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-amber-500 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </label>

      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Estado</span>
        <select
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md hover:border-slate-300"
          bind:value={status}
          on:change={() => (page = 1)}
        >
          <option value="all">Todos</option>
          <option value="active">Activos</option>
          <option value="inactive">Inactivos</option>
        </select>
      </label>

      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Precio mín.</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md"
          type="number"
          min="0"
          bind:value={minPrice}
          on:input={() => (page = 1)}
        />
      </label>

      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Precio máx.</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white focus:shadow-md"
          type="number"
          min="0"
          bind:value={maxPrice}
          on:input={() => (page = 1)}
        />
      </label>
    </div>

    <div class="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <label class="inline-flex items-center gap-3">
        <span class="text-xs font-medium text-slate-700">Ordenar por</span>
        <select
          class="rounded-2xl border-2 border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white hover:border-slate-300"
          bind:value={sort}
        >
          <option value="name">Nombre (A–Z)</option>
          <option value="price-asc">Precio ↑</option>
          <option value="price-desc">Precio ↓</option>
          <option value="stock-desc">Stock ↓</option>
        </select>
      </label>

      <div class="flex items-center gap-3 self-end sm:self-auto">
        <span class="text-xs text-slate-600 hidden sm:inline font-medium">{total} resultados</span>
        <button
          type="button"
          class="rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm
                 hover:border-slate-300 hover:bg-slate-50 hover:shadow active:scale-[.98] transition-all duration-200"
          on:click={resetFilters}
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  </div>

  <!-- PREMIUM CREATE PRODUCT FORM -->
  <div class="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/30 to-white backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-900/5">
    <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-100/40 via-orange-50/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
    
    <div class="relative flex items-start justify-between gap-4 mb-6">
      <div>
        <div class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-amber-500/30 mb-3">
          <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
          </svg>
          Nuevo Producto
        </div>
        <h2 class="text-xl font-bold text-slate-900">Crear producto</h2>
        <p class="text-sm text-slate-600 mt-1">
          Completa la información y sube imágenes para publicar un nuevo producto.
        </p>
      </div>
    </div>

    <div class="relative grid gap-4 sm:grid-cols-6">
      <label class="sm:col-span-2">
        <span class="block text-xs font-medium text-slate-700 mb-2">Nombre del producto</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md"
          placeholder="Ej: Cocina Lenga 90cm"
          bind:value={form.name}
          on:blur={() => {
            if (!form.slug.trim() && form.name) form.slug = slugify(form.name);
          }}
        />
      </label>

      <label class="sm:col-span-2">
        <span class="block text-xs font-medium text-slate-700 mb-2">Slug (URL)</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm font-mono shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md"
          placeholder="cocina-lenga-90"
          bind:value={form.slug}
        />
      </label>

      <label class="sm:col-span-2">
        <span class="block text-xs font-medium text-slate-700 mb-2">Categoría</span>
        <select
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md hover:border-slate-300"
          bind:value={form.category_id}
        >
          <option value="">Sin categoría</option>
          {#each categories as c}
            <option value={c.id}>{c.name}</option>
          {/each}
        </select>
      </label>

      <label class="sm:col-span-6">
        <span class="block text-xs font-medium text-slate-700 mb-2">Descripción</span>
        <textarea
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all resize-none
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md"
          placeholder="Descripción detallada del producto (opcional)"
          rows="3"
          bind:value={form.description}
        ></textarea>
      </label>

      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Precio (CLP)</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md"
          type="number"
          min="0"
          step="100"
          placeholder="0"
          bind:value={form.price}
        />
      </label>

      <label>
        <span class="block text-xs font-medium text-slate-700 mb-2">Stock inicial</span>
        <input
          class="w-full rounded-2xl border-2 border-slate-200/80 bg-white px-4 py-3 text-sm shadow-sm transition-all
                 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 focus:shadow-md"
          type="number"
          min="0"
          placeholder="0"
          bind:value={form.stock}
        />
      </label>
    </div>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <!-- Switch activo -->
      <label class="inline-flex items-center gap-2 select-none text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" bind:checked={form.is_active} class="peer sr-only" />
        <span
          class="relative inline-flex h-6 w-11 items-center rounded-full ring-1 ring-slate-300
                 bg-slate-300 peer-checked:bg-amber-600 peer-checked:ring-amber-500/40
                 transition-colors duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        >
          <span
            class="absolute left-1 h-4 w-4 rounded-full bg-white shadow-sm transform-gpu
                   transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                   peer-checked:translate-x-5 peer-active:scale-95"
          ></span>
        </span>
        <span class="ml-1">{form.is_active ? 'Activo' : 'Inactivo'}</span>
      </label>

      <!-- Imagen principal al crear -->
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm text-slate-700">Imagen principal</span>
        <label class="relative inline-flex cursor-pointer">
          <input type="file" accept="image/*" class="sr-only" on:change={onPickCreateMain} />
          <span class="rounded-xl ring-1 ring-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50 active:scale-[.98]">
            Seleccionar
          </span>
        </label>
        {#if createPreview}
          <div class="flex items-center gap-2">
            <img src={createPreview} alt="preview" class="h-10 w-10 object-cover rounded-lg ring-1 ring-slate-200" />
            <button
              type="button"
              class="text-xs text-rose-600 hover:underline"
              on:click={clearCreateMain}
            >
              Quitar
            </button>
          </div>
        {/if}
      </div>

      <div class="ml-auto">
        <button
          type="button"
          class="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-600/30 
                 hover:shadow-xl hover:shadow-amber-600/40 hover:scale-[1.02] active:scale-[.98] 
                 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
                 transition-all duration-200"
          on:click={create}
          disabled={creating}
        >
          <div class="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          {#if creating}
            <svg class="relative h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z" />
            </svg>
            <span class="relative">Creando producto…</span>
          {:else}
            <svg class="relative h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"/>
            </svg>
            <span class="relative">Crear Producto</span>
          {/if}
        </button>
      </div>
    </div>
  </div>

  <!-- PREMIUM PRODUCT GRID -->
  <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each paged as p (p.id)}
      <article
        class="group relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-500 hover:-translate-y-1"
      >
        <!-- Premium Image Container -->
        <div class="relative h-48 bg-gradient-to-br from-slate-100 to-slate-50 overflow-hidden">
          {#if p.image}
            <img src={p.image} alt={p.name} class="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          {:else}
            <div class="grid h-full place-items-center">
              <div class="text-center">
                <svg class="mx-auto h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p class="mt-2 text-xs text-slate-400">Sin imagen</p>
              </div>
            </div>
          {/if}

          <!-- Premium Status Badges -->
          <div class="absolute top-3 left-3 flex gap-2">
            {#if !p.is_active}
              <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 ring-1 ring-white/20 shadow-lg">
                <span class="h-1.5 w-1.5 rounded-full bg-red-400"></span>
                Inactivo
              </span>
            {/if}
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium px-3 py-1 ring-1 ring-slate-200/50 shadow-lg">
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {p.images?.length || 0}
            </span>
          </div>

          <!-- Premium Delete Button -->
          <button
            type="button"
            class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium
                   bg-white/90 backdrop-blur-sm text-rose-700 ring-1 ring-rose-200/50 shadow-lg
                   hover:bg-rose-50 hover:ring-rose-300 hover:shadow-xl active:scale-95
                   disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
            on:click={() => delProduct(p)}
            disabled={busyDelProd.has(p.id)}
            title="Eliminar producto"
          >
            {#if busyDelProd.has(p.id)}
              <svg class="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
              </svg>
              <span class="hidden sm:inline">Eliminando…</span>
            {:else}
              <svg viewBox="0 0 20 20" class="h-4 w-4" fill="currentColor">
                <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
              <span class="hidden sm:inline">Eliminar</span>
            {/if}
          </button>
        </div>

        <!-- Premium Card Content -->
        <div class="p-5 space-y-4 bg-gradient-to-b from-white to-slate-50/30">
          <!-- Header with Toggle -->
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <h3 class="font-semibold text-slate-900 text-base truncate group-hover:text-amber-700 transition-colors">{p.name}</h3>
              <p class="text-xs text-slate-500 font-mono mt-0.5">/{p.slug}</p>
            </div>

            <!-- Premium Toggle Switch -->
            <label class="inline-flex flex-col items-end gap-1 cursor-pointer group">
              <input
                type="checkbox"
                checked={p.is_active}
                on:change={() => toggleActive(p)}
                class="peer sr-only"
                disabled={busyToggle.has(p.id)}
              />
              <div
                class="relative inline-flex h-6 w-11 items-center rounded-full ring-2 ring-slate-200
                       bg-slate-300 peer-checked:bg-gradient-to-r peer-checked:from-amber-500 peer-checked:to-orange-500 peer-checked:ring-amber-400/30
                       transition-all duration-300"
              >
                <span
                  class="absolute left-0.5 h-5 w-5 rounded-full bg-white shadow-md transform-gpu
                         transition-all duration-300 peer-checked:translate-x-5"
                ></span>
              </div>
              <span class="text-[10px] font-medium {p.is_active ? 'text-amber-600' : 'text-slate-500'}">
                {#if busyToggle.has(p.id)}
                  <svg class="mx-auto h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                    <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                {:else}
                  {p.is_active ? 'Activo' : 'Inactivo'}
                {/if}
              </span>
            </label>
          </div>

          <!-- Price & Stock Premium Inputs -->
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <span class="text-xs font-medium text-slate-600 w-14">Precio:</span>
              <div class="flex-1 flex items-center gap-2">
                <input
                  class="flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-right font-semibold
                         focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
                  type="number"
                  min="0"
                  step="100"
                  value={p.price}
                  on:change={(e) => changePrice(p, e)}
                />
                {#if busyPrice.has(p.id)}
                  <svg class="h-4 w-4 animate-spin text-amber-600" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                    <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                {:else}
                  <span class="text-sm font-bold text-slate-900 whitespace-nowrap">{fmt(p.price)}</span>
                {/if}
              </div>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-xs font-medium text-slate-600 w-14">Stock:</span>
              <div class="flex-1 flex items-center gap-2">
                <input
                  class="w-20 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm text-right font-semibold
                         focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
                  type="number"
                  min="0"
                  value={p.stock}
                  on:change={(e) => changeStock(p, e)}
                />
                {#if busyStock.has(p.id)}
                  <svg class="h-4 w-4 animate-spin text-amber-600" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
                    <path d="M21 12a9 9 0 0 1-9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                {/if}

                {#if Number(p.stock) <= 0}
                  <span class="rounded-full bg-gradient-to-r from-rose-500 to-red-500 px-3 py-1 text-xs font-semibold text-white shadow-md">
                    Sin stock
                  </span>
                {:else if Number(p.stock) <= LOW_STOCK_LIMIT}
                  <span class="rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-3 py-1 text-xs font-semibold text-white shadow-md">
                    Stock bajo
                  </span>
                {/if}
              </div>
            </div>
          </div>

          <!-- Category Select -->
          <div>
            <label class="block">
              <span class="text-xs font-medium text-slate-600 mb-1.5 block">Categoría</span>
              <select
                class="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 hover:border-slate-300 transition-all"
                on:change={(e) => changeCategory(p, (e.currentTarget as HTMLSelectElement).value)}
                value={p.category?.id ?? ''}
              >
                <option value=''>Sin categoría</option>
                {#each categories as c}
                  <option value={c.id}>{c.name}</option>
                {/each}
              </select>
            </label>
          </div>

          <!-- Image Upload Section -->
          <div class="pt-2 border-t border-slate-100">
            <div class="space-y-3">
              <!-- Main Image -->
              <div>
                <span class="text-xs font-medium text-slate-600 block mb-2">Imagen principal</span>
                <label class="relative inline-flex cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    class="sr-only"
                    on:change={(e: any) => uploadMain(p, e.target.files?.[0], e)}
                    disabled={busyMain.has(p.id)}
                  />
                  <span class="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700
                               hover:border-amber-400 hover:text-amber-700 hover:bg-amber-50 active:scale-95 disabled:opacity-60 transition-all duration-200">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    {busyMain.has(p.id) ? 'Subiendo…' : 'Seleccionar'}
                  </span>
                </label>
              </div>

              <!-- Gallery -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-medium text-slate-600">Galería de imágenes</span>
                  <span class="text-xs text-slate-500 font-medium">({p.images?.length || 0})</span>
                </div>
                
                <label class="relative inline-flex cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    class="sr-only"
                    on:change={(e: any) => addGallery(p, e.target.files, e)}
                    disabled={busyGal.has(p.id)}
                  />
                  <span class="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600
                               hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 active:scale-95 disabled:opacity-60 transition-all duration-200">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    {busyGal.has(p.id) ? 'Subiendo…' : 'Agregar imágenes'}
                  </span>
                </label>

                {#if (p.images?.length || 0) > 0}
                  <div class="grid grid-cols-4 gap-2 mt-3">
                    {#each p.images ?? [] as img (img.id)}
                      <div class="relative group/img rounded-lg overflow-hidden ring-2 ring-slate-200 hover:ring-amber-400 transition-all">
                        <img
                          src={img.image}
                          alt="Galería"
                          class="h-20 w-full object-cover"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent opacity-0 group-hover/img:opacity-100 transition-opacity">
                          <button
                            type="button"
                            class="absolute bottom-1 right-1 rounded-lg bg-rose-600 text-white text-[10px] font-medium px-2 py-1
                                   hover:bg-rose-700 active:scale-95 disabled:opacity-60 transition-all shadow-lg"
                            on:click|stopPropagation|preventDefault={() => delGallery(p, img)}
                            disabled={busyDelImg.has(`${p.id}:${img.id}`)}
                          >
                            {busyDelImg.has(`${p.id}:${img.id}`) ? '…' : 'Eliminar'}
                          </button>
                        </div>
                      </div>
                    {/each}
                  </div>
                {/if}
              </div>
            </div>
          </div>
        </div>
      </article>
    {/each}
  </div>

  <!-- PREMIUM PAGINATION -->
  {#if totalPages > 1}
    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <button
        class="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm
               hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 hover:shadow active:scale-95 
               disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white transition-all duration-200"
        on:click={() => (page = Math.max(1, page - 1))}
        disabled={page === 1}
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Anterior
      </button>
      
      <div class="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 px-5 py-2.5 shadow-sm ring-1 ring-amber-100">
        <span class="text-sm font-medium text-slate-700">
          Página <span class="font-bold text-amber-700">{page}</span> de <span class="font-bold text-amber-700">{totalPages}</span>
        </span>
      </div>
      
      <button
        class="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm
               hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 hover:shadow active:scale-95 
               disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white transition-all duration-200"
        on:click={() => (page = Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
      >
        Siguiente
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div class="flex items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 shadow-sm">
        <span class="text-xs font-medium text-slate-600">Mostrar:</span>
        <select
          class="rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 text-sm font-medium
                 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all"
          bind:value={perPage}
        >
          <option value="6">6</option>
          <option value="10">10</option>
          <option value="18">18</option>
          <option value="30">30</option>
        </select>
      </div>
    </div>
  {/if}
</section>








