<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  $: order = $page.url.searchParams.get('order');
  $: amount = $page.url.searchParams.get('amount');

  let show = false;
  onMount(() => {
    setTimeout(() => (show = true), 100);
  });

  function formatAmount(val: string | null): string {
    if (!val) return '';
    const num = parseInt(val);
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(num);
  }
</script>

<svelte:head>
  <title>¡Pago Exitoso! - Tienda</title>
</svelte:head>

<section class="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center px-4 py-12">
  <div
    class="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in"
    class:opacity-0={!show}
    class:translate-y-8={!show}
    style="transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);"
  >
    <!-- Success Icon -->
    <div class="bg-gradient-to-br from-emerald-500 to-green-600 pt-12 pb-8 px-6 text-center relative overflow-hidden">
      <!-- Decorative circles -->
      <div class="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20"></div>
      <div class="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16"></div>

      <div class="relative">
        <!-- Animated checkmark -->
        <div class="mx-auto w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce-once">
          <svg class="w-14 h-14 text-emerald-500 animate-draw-check" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 class="mt-6 text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
          ¡Pago Exitoso! 🎉
        </h1>
        <p class="mt-3 text-emerald-50 text-lg">
          Tu pago fue procesado correctamente
        </p>
      </div>
    </div>

    <!-- Order Details -->
    <div class="p-8 md:p-12 space-y-6">
      <div class="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 space-y-4 border border-gray-100">
        {#if order}
          <div class="flex justify-between items-center pb-4 border-b border-gray-200">
            <span class="text-sm font-medium text-gray-600">Número de Orden</span>
            <span class="text-lg font-bold text-gray-900 font-mono">#{order}</span>
          </div>
        {/if}

        {#if amount}
          <div class="flex justify-between items-center">
            <span class="text-sm font-medium text-gray-600">Monto Pagado</span>
            <span class="text-2xl font-bold text-emerald-600">
              {formatAmount(amount)}
            </span>
          </div>
        {/if}

        <div class="pt-4 border-t border-gray-200">
          <div class="flex items-start gap-3 text-sm text-gray-600">
            <svg class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>
              Recibirás un correo electrónico con los detalles de tu pedido y el comprobante de pago.
            </p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 pt-4">
        <a
          href="/mi-cuenta/pedidos"
          class="flex-1 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
        >
          Ver mis pedidos
        </a>
        <a
          href="/"
          class="flex-1 px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 text-center"
        >
          Volver a la tienda
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  @keyframes scale-in {
    from {
      opacity: 0;
      transform: scale(0.9) translateY(20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  @keyframes bounce-once {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
  }

  @keyframes draw-check {
    0% {
      stroke-dasharray: 0 100;
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      stroke-dasharray: 100 100;
      opacity: 1;
    }
  }

  .animate-scale-in {
    animation: scale-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .animate-bounce-once {
    animation: bounce-once 0.8s ease-in-out;
  }

  .animate-draw-check {
    animation: draw-check 0.8s ease-in-out 0.3s both;
  }
</style>

