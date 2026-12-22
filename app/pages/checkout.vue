<script>
import products from '~/data/products'
import cart from '~/data/cart'

export default {
  setup() {
    // Keep the checkout out of search results
    useSeoMeta({ title: 'Checkout', robots: 'noindex' })
  },

  data() {
    return {
      cart: cart,
      steps: ['Cart', 'Billing & address', 'Payment'],
      currentStep: 0,
      code: 'DISCOUNT5',
      discount: 0,
      codeError: '',
    }
  },

  computed: {
    count() {
      return this.cart.count()
    },

    subtotal() {
      return this.cart.items.reduce(
        (total, item) => total + this.product(item).price * item.quantity,
        0,
      )
    },

    // The discount can never be more than the subtotal
    discountAmount() {
      return Math.min(this.discount, this.subtotal)
    },

    total() {
      return this.subtotal - this.discountAmount
    },
  },

  methods: {
    product(item) {
      return products.find((product) => product.id === item.id)
    },

    money(amount) {
      return amount === 0 ? '$0' : '$' + amount.toFixed(2)
    },

    applyCode() {
      // Demo code: DISCOUNT5 takes $5 off
      const valid = this.code.trim().toUpperCase() === 'DISCOUNT5'
      this.discount = valid ? 5 : 0
      this.codeError = valid ? '' : 'This code is not valid.'
    },
  },
}
</script>

<template>
  <main class="mx-auto max-w-[1200px] px-6 pb-20">
    <h1 class="pt-10 text-2xl leading-9 font-bold">Checkout</h1>

    <!-- Steps -->
    <ol class="mt-10 grid grid-cols-3 lg:w-2/3">
      <li
        v-for="(step, index) in steps"
        :key="step"
        class="relative text-center"
        :aria-current="index === currentStep ? 'step' : null"
      >
        <span
          v-if="index > 0"
          class="absolute top-[9px] right-[calc(50%+20px)] left-[calc(-50%+20px)] h-0.5 bg-gray-200"
        />
        <span
          class="mx-auto mt-2 block size-2 rounded-full"
          :class="index <= currentStep ? 'bg-[#00a76f]' : 'bg-muted'"
        />
        <span
          class="mt-6 block leading-[22px] font-semibold"
          :class="index <= currentStep ? '' : 'text-[#637381]'"
        >
          {{ step }}
        </span>
      </li>
    </ol>

    <div
      class="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,760fr)_minmax(0,368fr)]"
    >
      <!-- Cart -->
      <div>
        <section class="min-h-[416px] rounded-2xl p-6 shadow-card">
          <h2 class="text-lg leading-7 font-semibold">
            Cart
            <span class="text-base font-normal text-[#637381]"
              >({{ count }} {{ count === 1 ? 'item' : 'items' }})</span
            >
          </h2>

          <EmptyCart v-if="cart.items.length === 0" class="pt-20 pb-8" />

          <ul v-else class="mt-4 divide-y divide-dashed divide-gray-200">
            <li
              v-for="item in cart.items"
              :key="`${item.id}-${item.color}-${item.size}`"
              class="flex flex-wrap items-center gap-4 py-4"
            >
              <img
                :src="product(item).images?.[0] || `/products/${item.id}.webp`"
                :alt="product(item).name"
                class="size-16 rounded-xl object-cover"
              />

              <div class="min-w-40 flex-1">
                <NuxtLink :to="`/product/${item.id}`" class="font-semibold hover:underline">
                  {{ product(item).name }}
                </NuxtLink>
                <p class="mt-1 flex items-center gap-2 text-xs text-[#637381]">
                  Size: {{ item.size }}
                  <span
                    class="size-3.5 rounded-full border border-gray-300"
                    :style="{ backgroundColor: item.color }"
                  />
                </p>
                <p class="mt-1 text-xs text-[#637381]">{{ money(product(item).price) }} each</p>
              </div>

              <div class="flex h-8 w-24 overflow-hidden rounded-lg border border-gray-200">
                <button
                  class="w-8 text-lg leading-none disabled:opacity-40"
                  aria-label="Less"
                  :disabled="item.quantity === 1"
                  @click="item.quantity--"
                >
                  −
                </button>
                <span class="grid flex-1 place-items-center bg-gray-100 font-semibold">{{
                  item.quantity
                }}</span>
                <button
                  class="w-8 text-lg leading-none disabled:opacity-40"
                  aria-label="More"
                  :disabled="item.quantity >= cart.maxQuantity"
                  @click="item.quantity++"
                >
                  +
                </button>
              </div>

              <p class="w-20 text-right font-semibold">
                {{ money(product(item).price * item.quantity) }}
              </p>

              <button
                class="text-[#637381] hover:text-sale"
                :aria-label="`Remove ${product(item).name}`"
                @click="cart.remove(item)"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="size-5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </li>
          </ul>
        </section>

        <NuxtLink
          to="/"
          class="mt-6 inline-flex h-9 items-center gap-2.5 px-1.5 font-bold hover:underline"
        >
          <svg
            viewBox="0 0 24 24"
            class="size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.500"
          >
            <path d="m15 5-6 7 6 7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          Continue shopping
        </NuxtLink>
      </div>

      <!-- Order summary -->
      <div>
        <section class="rounded-2xl p-6 shadow-card">
          <h2 class="text-lg leading-7 font-semibold">Order summary</h2>

          <dl class="mt-6 space-y-4 leading-[22px]">
            <div class="flex justify-between">
              <dt class="text-[#637381]">Subtotal</dt>
              <dd class="font-semibold">{{ money(subtotal) }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-[#637381]">Discount</dt>
              <dd class="font-semibold">
                {{ discountAmount ? '-' + money(discountAmount) : '-' }}
              </dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-[#637381]">Shipping</dt>
              <dd class="font-semibold">Free</dd>
            </div>
            <div
              class="flex justify-between border-t border-dashed border-gray-200 pt-4 text-base leading-6 font-semibold"
            >
              <dt>Total</dt>
              <dd class="text-sale">{{ money(total) }}</dd>
            </div>
          </dl>
          <p class="mt-1 text-right text-xs leading-[18px] italic">(VAT included if applicable)</p>

          <form
            class="mt-[18px] flex h-14 items-center rounded-lg border border-gray-200 pr-3.5 pl-3.5 focus-within:border-ink"
            @submit.prevent="applyCode"
          >
            <input
              v-model="code"
              aria-label="Discount code"
              placeholder="Discount code"
              class="w-full min-w-0 text-[15px] outline-none"
            />
            <button class="px-2 py-1 font-bold text-[#00a76f]">Apply</button>
          </form>
          <p v-if="codeError" class="mt-2 text-xs text-sale">{{ codeError }}</p>
        </section>

        <button
          class="mt-6 h-12 w-full rounded-lg bg-ink text-[15px] font-bold text-white hover:bg-gray-700 disabled:bg-[#e3e7ea] disabled:text-muted"
          :disabled="cart.items.length === 0"
        >
          Check out
        </button>
      </div>
    </div>
  </main>
</template>
