<script lang="ts">
  import { onMount } from "svelte";
  import { cart, total, loadCart, update, remove } from "$lib/cart.store";
  import { get } from "svelte/store";
  import { goto } from "$app/navigation";
  import { env } from "$env/dynamic/public";

  // URL base de la API (local por defecto)
  const API = env.PUBLIC_API_URL || "http://127.0.0.1:8000";

  // Leer csrftoken de la cookie
  function csrftoken(): string {
    if (typeof document === "undefined") return "";
    return (
      document.cookie
        .split("; ")
        .find((x) => x.startsWith("csrftoken="))
        ?.split("=")[1] ?? ""
    );
  }

  // Solo Webpay
  type PaymentMethod = "webpay";

  let form = {
    full_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    region: "",
    notes: "",
    payment_method: "webpay" as PaymentMethod,
  };

  let sending = false;
  let error = "";

  onMount(loadCart);

  function fmt(n: number) {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(n);
  }

  async function submit() {
    error = "";
    const c = get(cart);

    if (!c || !c.items?.length) {
      error = "Tu carrito está vacío.";
      return;
    }
    if (!form.full_name?.trim() || !form.email?.trim()) {
      error = "Ingresa tu nombre y correo.";
      return;
    }

    sending = true;
    try {
      // === FLUJO WEBPAY PLUS (crea la orden + inicia Webpay) ===
      // === FLUJO WEBPAY PLUS (crea la orden + inicia Webpay) ===
      const amount = Math.round(get(total) || 0);
      if (!amount || amount <= 0) {
        throw new Error("El monto del pedido no es válido.");
      }

      const buy_order = `ORDER-${Date.now()}`; // el backend igualmente usa su propio ORDER-<id>

      const res = await fetch(`${API}/api/webpay/create/`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrftoken(),
        },
        body: JSON.stringify({
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          region: form.region,
          notes: form.notes,
          buy_order,
          amount, // opcional, el backend recalcula igual desde el carrito
        }),
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error("Webpay error:", txt);

        // Por si en el futuro chequeas stock en este endpoint
        if (
          txt.toLowerCase().includes("stock") ||
          txt.toLowerCase().includes("insufficient") ||
          txt.toLowerCase().includes("insuficiente")
        ) {
          throw new Error(
            "😔 Lo sentimos, algunos productos en tu carrito ya no tienen stock suficiente. Por favor, revisa las cantidades disponibles.",
          );
        }

        throw new Error(
          "No pudimos iniciar el pago con Webpay. Por favor, intenta nuevamente.",
        );
      }

      const data = await res.json(); // { token, url, order_id, buy_order }

      if (!data?.token || !data?.url) {
        throw new Error(
          "Hubo un problema al conectar con Webpay. Por favor, intenta nuevamente.",
        );
      }

      // Crear formulario y hacer POST a Webpay con token_ws
      const formWebpay = document.createElement("form");
      formWebpay.method = "POST";
      formWebpay.action = data.url;

      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "token_ws";
      input.value = data.token;

      formWebpay.appendChild(input);
      document.body.appendChild(formWebpay);
      formWebpay.submit(); // redirige al formulario de Webpay

      return;
    } catch (e: any) {
      console.error(e);
      error = String(e?.message ?? e) || "Error al conectar con el servidor.";
    } finally {
      sending = false;
    }
  }
</script>

<section class="mx-auto max-w-5xl px-4 py-10">
  <h1 class="text-2xl md:text-3xl font-semibold text-amber-800">Checkout</h1>

  <div class="mt-6 grid gap-6 md:grid-cols-5">
    <!-- Form -->
    <div
      class="md:col-span-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"
    >
      <!-- ALERTA DE SOLO RETIRO -->
      <div
        class="mb-6 rounded-xl bg-amber-50 border border-amber-200 p-4 flex gap-3 items-start"
      >
        <svg
          class="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <div>
          <h3 class="text-sm font-bold text-amber-800">
            Importante: Solo Retiro en Tienda
          </h3>
          <p class="text-sm text-amber-700 mt-1">
            Por el momento <strong>no realizamos envíos a domicilio</strong>.
            Todas las compras deben ser retiradas en nuestro local en
            <span class="font-semibold">Lautaro 855, Coyhaique</span>.
          </p>
        </div>
      </div>

      <h2 class="text-lg font-medium mb-4">Tus datos</h2>

      {#if error}
        <p
          class="mb-3 rounded-lg bg-rose-50 text-rose-700 px-3 py-2 text-sm ring-1 ring-rose-200"
        >
          {error}
        </p>
      {/if}

      <div class="grid sm:grid-cols-2 gap-3">
        <label class="block">
          <span class="text-xs text-slate-600">Nombre completo</span>
          <input
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.full_name}
            placeholder="Juan Pérez"
          />
        </label>
        <label class="block">
          <span class="text-xs text-slate-600">Correo</span>
          <input
            type="email"
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.email}
            placeholder="juan@ejemplo.com"
          />
        </label>

        <label class="block">
          <span class="text-xs text-slate-600">Teléfono</span>
          <input
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.phone}
            placeholder="+56 9 1234 5678"
          />
        </label>

        <!-- Dirección aclarada -->
        <label class="block sm:col-span-2">
          <span class="text-xs text-slate-600"
            >Dirección (para boleta/factura)</span
          >
          <input
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.address}
            placeholder="Calle, número, comuna..."
          />
        </label>

        <label class="block">
          <span class="text-xs text-slate-600">Ciudad</span>
          <input
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.city}
          />
        </label>
        <label class="block">
          <span class="text-xs text-slate-600">Región</span>
          <input
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.region}
          />
        </label>

        <!-- Método de entrega forzado -->
        <div class="sm:col-span-2 mt-2">
          <span class="text-xs text-slate-600 block mb-1"
            >Método de entrega</span
          >
          <div
            class="rounded-lg border border-amber-200 bg-amber-50/50 p-3 flex items-center gap-3"
          >
            <div
              class="h-5 w-5 rounded-full border-[5px] border-amber-600 bg-white"
            ></div>
            <div class="flex-1">
              <p class="text-sm font-semibold text-slate-900">
                Retiro en Tienda
              </p>
              <p class="text-xs text-slate-600">Lautaro 855, Coyhaique</p>
            </div>
            <span
              class="text-xs font-bold text-emerald-600 uppercase tracking-wide"
              >Gratis</span
            >
          </div>
        </div>

        <label class="block sm:col-span-2 mt-2">
          <span class="text-xs text-slate-600">Notas adicionales</span>
          <textarea
            rows="2"
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.notes}
            placeholder="¿Quién retira? ¿Algún detalle extra?"
          ></textarea>
        </label>

        <!-- Método de pago -->
        <div class="sm:col-span-2 mt-2">
          <span class="text-xs text-slate-600 block mb-1">Método de Pago</span>
          <select
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            bind:value={form.payment_method}
          >
            <option value="webpay">Webpay (Tarjetas de crédito/débito)</option>
          </select>

          <!-- Nota sobre transferencia -->
          <p class="mt-2 text-[11px] text-slate-500 leading-snug">
            Si prefieres pagar mediante <span class="font-semibold"
              >transferencia bancaria</span
            >, puedes escribirnos directamente a nuestro
            <span class="font-semibold">WhatsApp</span> o enviar un mensaje a
            través de la sección
            <span class="font-semibold">Contacto</span>, y coordinamos tu pago
            manualmente.
          </p>
        </div>
      </div>

      <div class="mt-5">
        <button
          type="button"
          on:click={submit}
          class="inline-flex items-center gap-2 rounded-xl bg-amber-600 text-white px-4 py-2 text-sm font-medium shadow hover:bg-amber-700 disabled:opacity-60"
          disabled={sending}
        >
          {#if sending}
            <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-opacity=".25"
                stroke-width="3"
              />
              <path
                d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"
                fill="currentColor"
              />
            </svg>
            Procesando…
          {:else}
            Pagar
          {/if}
        </button>
      </div>
    </div>

    <!-- Resumen -->
    <aside
      class="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 h-fit"
    >
      <h2 class="text-lg font-medium mb-4">Tu pedido</h2>

      {#if $cart?.items?.length}
        <ul class="space-y-4">
          {#each $cart.items as it}
            <li
              class="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0"
            >
              <img
                src={it.product?.image || "/images/placeholder-product.jpg"}
                alt={it.product?.name}
                class="h-16 w-16 rounded-lg object-cover ring-1 ring-slate-200"
              />
              <div class="flex-1 min-w-0">
                <div class="text-sm font-medium truncate mb-1">
                  {it.product?.name}
                </div>
                <div class="text-xs text-slate-500 mb-2">
                  {fmt(it.unit_price)} c/u
                </div>

                <!-- Controles de cantidad -->
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    on:click={() => update(it.id, Math.max(0, it.qty - 1))}
                    class="h-7 w-7 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-50 active:scale-95 transition"
                    disabled={sending}
                  >
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>

                  <span
                    class="text-sm font-medium text-slate-900 min-w-[2rem] text-center"
                  >
                    {it.qty}
                  </span>

                  <button
                    type="button"
                    on:click={() => update(it.id, it.qty + 1)}
                    class="h-7 w-7 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-50 active:scale-95 transition"
                    disabled={sending}
                  >
                    <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 5v14M5 12h14"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    on:click={() => remove(it.id)}
                    class="ml-2 text-xs text-rose-600 hover:text-rose-700 hover:underline"
                    disabled={sending}
                  >
                    Eliminar
                  </button>
                </div>
              </div>

              <div class="text-sm font-semibold text-slate-900 text-right">
                {fmt(it.subtotal)}
              </div>
            </li>
          {/each}
        </ul>

        <div
          class="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between"
        >
          <span class="text-slate-600 font-medium">Total</span>
          <b class="text-xl text-slate-900">{fmt($total)}</b>
        </div>
      {:else}
        <p class="text-slate-600 text-sm">Tu carrito está vacío.</p>
      {/if}
    </aside>
  </div>
</section>
