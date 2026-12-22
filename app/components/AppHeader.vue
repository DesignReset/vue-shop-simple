<script>
import cart from '~/data/cart'

export default {
  data() {
    return {
      menuOpen: false,
      links: [
        { name: 'Home', url: '/' },
        { name: 'Components', url: '#' },
        { name: 'Pages', url: '#', arrow: true },
        { name: 'Docs', url: '#' },
      ],
    }
  },

  computed: {
    cartCount() {
      return cart.count()
    },
  },
}
</script>

<template>
  <header class="relative">
    <div class="mx-auto flex h-18 max-w-[1200px] items-center px-6">
      <NuxtLink to="/"><AppLogo /></NuxtLink>

      <nav
        class="ml-auto gap-10 font-medium max-md:absolute max-md:inset-x-0 max-md:top-18 max-md:z-20 max-md:flex-col max-md:gap-5 max-md:bg-white max-md:p-6 max-md:shadow-card md:flex"
        :class="menuOpen ? 'max-md:flex' : 'max-md:hidden'"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.name"
          :to="link.url"
          class="flex items-center gap-1.5 hover:text-emerald-600"
        >
          {{ link.name }}
          <svg
            v-if="link.arrow"
            viewBox="0 0 24 24"
            class="size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </NuxtLink>
      </nav>

      <button class="ml-7 text-[#637381] max-md:ml-auto" aria-label="Settings">
        <svg viewBox="0 0 24 24" class="size-6" fill="currentColor">
          <g opacity=".5">
            <circle cx="12" cy="5" r="3.5" />
            <circle cx="18" cy="8.5" r="3.5" />
            <circle cx="18" cy="15.5" r="3.5" />
            <circle cx="12" cy="19" r="3.5" />
            <circle cx="6" cy="15.5" r="3.5" />
            <circle cx="6" cy="8.5" r="3.5" />
            <circle cx="12" cy="12" r="6" />
          </g>
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
      <button
        class="ml-5 h-9 rounded-lg border border-gray-200 px-3 font-bold hover:bg-gray-50 max-sm:hidden"
      >
        Sign in
      </button>
      <button class="ml-3 h-9 rounded-lg bg-ink px-3 font-bold text-white hover:bg-gray-700">
        Purchase
      </button>

      <button
        class="ml-3 md:hidden"
        aria-label="Menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <!-- Floating cart -->
    <NuxtLink
      v-if="$route.path !== '/checkout'"
      to="/checkout"
      class="fixed top-28 right-0 z-10 rounded-l-2xl bg-white py-2 pr-6 pl-4 shadow-[-12px_12px_32px_-4px_rgb(145_158_171/0.36)]"
      :aria-label="`Cart, ${cartCount} items`"
    >
      <span class="relative block">
        <svg viewBox="0 0 24 24" class="size-6" fill="currentColor">
          <path
            fill-rule="evenodd"
            d="M8.4 3.2 6 8H3.5a1 1 0 0 0-1 1v1.5a1 1 0 0 0 1 1h.3l1 7.2A2.7 2.7 0 0 0 7.500 21h9a2.700 2.700 0 0 0 2.700-2.300l1-7.200h.3a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H18l-2.400-4.800-1.800.9L15.800 8H8.200l2-3.900zM8 13h1.500v5H8zm3.250 0h1.500v5h-1.500zm3.250 0H16v5h-1.500z"
          />
        </svg>
        <span
          class="absolute -top-2.5 -right-3 grid size-5 place-items-center rounded-full bg-sale text-xs font-medium text-white"
        >
          {{ cartCount }}
        </span>
      </span>
    </NuxtLink>
  </header>
</template>
