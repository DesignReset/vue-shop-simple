<script>
import products from '~/data/products'

export default {
  setup() {
    const { siteUrl } = useRuntimeConfig().public
    const title = 'Shop Shoes Online'
    const description =
      'Browse sneakers, boots, loafers and heels. Search, filter and sort to find your next pair of shoes.'

    useSeoMeta({
      title: title,
      description: description,
      ogTitle: title,
      ogDescription: description,
      ogImage: siteUrl + '/products/8-main.webp',
    })
  },

  data() {
    return {
      products: products,
      search: '',
      sortBy: 'featured',
      showFilters: false,
      filter: 'all',
      page: 1,
      totalPages: 8, // demo value: change it when you load real pages of products
    }
  },

  computed: {
    visibleProducts() {
      const text = this.search.trim().toLowerCase()

      const list = this.products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(text)
        const matchesFilter = this.filter === 'all' || product.label === this.filter
        return matchesSearch && matchesFilter
      })

      if (this.sortBy === 'low') list.sort((a, b) => a.price - b.price)
      if (this.sortBy === 'high') list.sort((a, b) => b.price - a.price)

      return list
    },
  },
}
</script>

<template>
  <main class="mx-auto max-w-[1200px] px-6 pb-20">
    <h1 class="pt-6 text-2xl leading-9 font-bold">Shop</h1>

    <!-- Search, filters and sorting -->
    <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
      <label
        class="flex h-14 w-full items-center gap-3 rounded-lg border border-gray-200 px-4 focus-within:border-ink sm:w-[260px]"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-5 shrink-0 text-muted"
          fill="none"
          stroke="currentColor"
          stroke-width="2.200"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16.500 16.500 4 4" stroke-linecap="round" />
        </svg>
        <input
          v-model="search"
          type="search"
          placeholder="Search..."
          aria-label="Search products"
          class="w-full text-[15px] outline-none placeholder:text-muted"
        />
      </label>

      <div class="flex items-center gap-5">
        <button
          class="flex items-center gap-2 font-bold"
          :aria-expanded="showFilters"
          @click="showFilters = !showFilters"
        >
          Filters
          <svg
            viewBox="0 0 24 24"
            class="size-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.200"
          >
            <path d="M3 6h18M6 12h12M10 18h4" stroke-linecap="round" />
          </svg>
        </button>

        <label class="relative flex items-center font-medium">
          Sort by:
          <select
            v-model="sortBy"
            class="field-sizing-content cursor-pointer appearance-none pr-8 pl-1 font-bold outline-none"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
          <svg
            viewBox="0 0 24 24"
            class="pointer-events-none absolute right-1.5 size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2.500"
          >
            <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </label>
      </div>
    </div>

    <div v-if="showFilters" class="mt-4 flex justify-end gap-2">
      <button
        v-for="option in ['all', 'new', 'sale']"
        :key="option"
        class="rounded-full border px-4 py-1.5 font-medium capitalize"
        :class="
          filter === option ? 'border-ink bg-ink text-white' : 'border-gray-200 hover:bg-gray-50'
        "
        @click="filter = option"
      >
        {{ option }}
      </button>
    </div>

    <!-- Products -->
    <div class="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <ProductCard v-for="product in visibleProducts" :key="product.id" :product="product" />
    </div>

    <p v-if="visibleProducts.length === 0" class="py-20 text-center text-muted">
      No products found.
    </p>

    <!-- Pagination -->
    <nav class="mt-16 flex items-center justify-center gap-1.5" aria-label="Pages">
      <button
        class="grid size-8 place-items-center disabled:opacity-50"
        aria-label="Previous page"
        :disabled="page === 1"
        @click="page--"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-4"
          fill="none"
          stroke="currentColor"
          stroke-width="2.500"
        >
          <path d="m15 6-6 6 6 6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <template v-for="number in totalPages" :key="number">
        <button
          v-if="number <= 5 || number === totalPages || number === page"
          class="grid size-8 place-items-center rounded-full"
          :class="number === page ? 'bg-ink font-semibold text-white' : 'hover:bg-gray-100'"
          :aria-current="number === page ? 'page' : null"
          @click="page = number"
        >
          {{ number }}
        </button>
        <span
          v-else-if="number === 6 || (number === 7 && page === 6)"
          class="grid size-8 place-items-center"
          >...</span
        >
      </template>

      <button
        class="grid size-8 place-items-center disabled:opacity-50"
        aria-label="Next page"
        :disabled="page === totalPages"
        @click="page++"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-4"
          fill="none"
          stroke="currentColor"
          stroke-width="2.500"
        >
          <path d="m9 6 6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </nav>
  </main>
</template>
