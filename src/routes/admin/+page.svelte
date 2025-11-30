<script lang="ts">
  import { onMount } from 'svelte';
  import { get } from 'svelte/store';
  import { user } from '$lib/auth.store';
  import { refreshContactStats } from '$lib/stores/contactStats.store';

  // Solo cargamos stats de reclamos si el usuario es staff
  onMount(() => {
    const u = get(user);
    if (u?.authenticated && u?.is_staff) {
      refreshContactStats().catch((e) => {
        console.error('No se pudieron cargar las stats de reclamos:', e);
      });
    }
  });
</script>

<main class="relative min-h-screen">
  <!-- Premium gradient background -->
  <div class="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-slate-100/30 to-white"></div>
  <div class="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-200/20 via-transparent to-transparent"></div>
  
  <div class="max-w-7xl mx-auto px-4 py-8 space-y-8">
    {#if $user?.authenticated && $user?.is_staff}
      <!-- PREMIUM HEADER -->
      <header class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-700/40 via-transparent to-transparent"></div>
        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]"></div>
        
        <div class="relative">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/20 mb-4">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-300 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-slate-300"></span>
            </span>
            Panel de Administración
          </div>
          <h1 class="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
            Bienvenido, {$user?.email?.split('@')[0] || 'Admin'}
          </h1>
          <p class="text-slate-300 text-lg max-w-2xl">
            Gestiona todos los aspectos de tu tienda desde un solo lugar.
          </p>
        </div>
      </header>

      <!-- PREMIUM NAVIGATION CARDS -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Products Card - Amber/Orange -->
        <a href="/admin/products" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-amber-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Productos</h3>
            <p class="text-sm text-slate-600">Gestiona catálogo, precios e imágenes</p>
          </div>
        </a>

        <!-- Orders Card - Slate -->
        <a href="/admin/orders" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-slate-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Órdenes</h3>
            <p class="text-sm text-slate-600">Revisa pedidos y su estado</p>
          </div>
        </a>

        <!-- Home Media Card - Emerald/Teal -->
        <a href="/admin/home-media" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-emerald-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Inicio</h3>
            <p class="text-sm text-slate-600">Slider de la portada</p>
          </div>
        </a>

        <!-- Gallery Card - Blue/Indigo -->
        <a href="/admin/gallery-media" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-blue-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Galería</h3>
            <p class="text-sm text-slate-600">Gestiona la galería pública</p>
          </div>
        </a>

        <!-- Users Card - Indigo -->
        <a href="/admin/users" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-indigo-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Usuarios</h3>
            <p class="text-sm text-slate-600">Gestiona cuentas de usuario</p>
          </div>
        </a>

        <!-- Statistics Card - Cyan/Sky -->
        <a href="/admin/estadisticas" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-cyan-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-500 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Estadísticas</h3>
            <p class="text-sm text-slate-600">Análisis de productos y categorías</p>
          </div>
        </a>

        <!-- Contact/Claims Card - Rose/Pink -->
        <a href="/admin/reclamos" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-rose-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Reclamos</h3>
            <p class="text-sm text-slate-600">Gestiona mensajes de clientes</p>
          </div>
        </a>

        <!-- News Card - Purple/Violet -->
        <a href="/admin/noticias" class="group relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white via-purple-50/30 to-white backdrop-blur-xl p-6 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-100/40 to-transparent rounded-full blur-2xl pointer-events-none"></div>
          <div class="relative">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clip-rule="evenodd"/>
                <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">Noticias</h3>
            <p class="text-sm text-slate-600">Gestión de noticias y eventos</p>
          </div>
        </a>
      </div>
    {:else}
      <!-- Premium Not Authenticated State -->
      <div class="min-h-[60vh] flex items-center justify-center">
        <div class="text-center px-4">
          <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 mb-6">
            <svg class="h-10 w-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-slate-900 mb-3">Acceso Restringido</h2>
          <p class="text-slate-600 max-w-md mx-auto">
            Inicia sesión con una cuenta de staff para acceder al panel de administración.
          </p>
        </div>
      </div>
    {/if}
  </div>
</main>
