<script>
import products from '~/data/products'
import cart from '~/data/cart'

export default {
  setup() {
    const product = products.find((item) => item.id === Number(useRoute().params.id))

    if (!product) {
      // Tell search engines this page does not exist
      if (import.meta.server) setResponseStatus(useRequestEvent(), 404)
      useSeoMeta({ title: 'Product not found', robots: 'noindex' })
      return
    }

    const { siteUrl } = useRuntimeConfig().public
    const url = `${siteUrl}/product/${product.id}`
    const images = (product.images || [`/products/${product.id}.webp`]).map(
      (image) => siteUrl + image,
    )
    const price = product.price.toFixed(2)
    const description = `Buy ${product.name} for $${price}. Choose your color and size, and order online.`

    useSeoMeta({
      title: product.name,
      description: description,
      ogTitle: product.name,
      ogDescription: description,
      ogImage: images[0],
      ogImageAlt: product.name,
    })

    // Product details for Google, so it can show the price in search results
    const productData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: description,
      image: images,
      sku: String(product.id),
      offers: {
        '@type': 'Offer',
        url: url,
        price: price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    }

    const breadcrumbData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Shop', item: siteUrl + '/' },
        { '@type': 'ListItem', position: 2, name: product.name, item: url },
      ],
    }

    useHead({
      script: [
        { type: 'application/ld+json', innerHTML: JSON.stringify(productData) },
        { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbData) },
      ],
    })
  },

  data() {
    const product = products.find((item) => item.id === Number(this.$route.params.id))

    return {
      product: product,
      images: product?.images || [`/products/${product?.id}.webp`],
      imageIndex: 0,
      color: product?.colors[0],
      size: 9,
      sizes: [6, 7, 8, 9, 10, 11, 12],
      quantity: 1,
      favorite: false,
      added: false,
      tab: 'description',

      // Demo details, the same for every product
      available: cart.maxQuantity,
      rating: 3.7,
      reviews: '9.12k',
      description:
        'Featuring the original ripple design inspired by Japanese bullet trains, the Nike Air Max 97 lets you push your style full-speed ahead.',
      features: [
        {
          icon: 'badge',
          title: '100% original',
          text: 'Chocolate bar candy canes ice cream toffee cookie halvah.',
        },
        {
          icon: 'clock',
          title: '10 days replacement',
          text: 'Marshmallow biscuit donut dragée fruitcake wafer.',
        },
        {
          icon: 'shield',
          title: 'Year warranty',
          text: 'Cotton candy gingerbread cake I love sugar sweet.',
        },
      ],
      specifications: [
        { name: 'Category', value: 'Mobile' },
        { name: 'Manufacturer', value: 'Apple' },
        { name: 'Warranty', value: '12 Months' },
        { name: 'Serial number', value: '358607726380311' },
        { name: 'Ships from', value: 'United States' },
      ],
      details: [
        'The foam sockliner feels soft and comfortable',
        'Pull tab',
        'Not intended for use as Personal Protective Equipment',
        'Colour Shown: White/Black/Oxygen Purple/Action Grape',
        'Style: 921826-109',
        'Country/Region of Origin: China',
      ],
      benefits: [
        'Mesh and synthetic materials on the upper keep the fluid look of the OG while adding comfort and durability.',
        'Originally designed for performance running, the full-length Max Air unit adds soft, comfortable cushioning underfoot.',
        'The foam midsole feels springy and soft.',
        'The rubber outsole adds traction and durability.',
      ],
    }
  },

  methods: {
    showImage(index) {
      this.imageIndex = index

      // Keep the selected thumbnail in view
      const list = this.$refs.thumbnails
      const thumbnail = list.children[index]
      list.scrollTo({ left: thumbnail.offsetLeft - list.clientWidth / 2 + 32, behavior: 'smooth' })
    },

    addToCart() {
      cart.add(this.newItem())
      this.added = true
      setTimeout(() => (this.added = false), 1500)
    },

    buyNow() {
      // Don't add it twice if it is already in the cart
      if (!cart.find(this.newItem())) cart.add(this.newItem())
      this.$router.push('/checkout')
    },

    newItem() {
      return { id: this.product.id, color: this.color, size: this.size, quantity: this.quantity }
    },
  },
}
</script>

<template>
  <main v-if="product" class="mx-auto max-w-[1200px] px-6 pb-20">
    <!-- Breadcrumbs -->
    <nav class="flex flex-wrap items-center gap-4 pt-6 leading-[22px]" aria-label="Breadcrumb">
      <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
      <span class="size-1 rounded-full bg-muted" />
      <NuxtLink to="/" class="hover:underline">Shop</NuxtLink>
      <span class="size-1 rounded-full bg-muted" />
      <span class="text-muted">{{ product.name }}</span>
    </nav>

    <div
      class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,645fr)_minmax(0,443fr)] lg:gap-16"
    >
      <!-- Photos -->
      <div>
        <div class="relative">
          <img
            :src="images[imageIndex]"
            :alt="product.name"
            class="aspect-square w-full rounded-2xl object-cover"
          />
          <div
            v-if="images.length > 1"
            class="absolute right-4 bottom-4 flex h-9 items-center gap-1 rounded-lg bg-ink/50 px-1.5 font-semibold text-white"
          >
            <button
              class="grid size-6 place-items-center disabled:opacity-40"
              aria-label="Previous photo"
              :disabled="imageIndex === 0"
              @click="showImage(imageIndex - 1)"
            >
              <svg
                viewBox="0 0 24 24"
                class="size-4"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="m15 5-6 7 6 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            {{ imageIndex + 1 }}/{{ images.length }}
            <button
              class="grid size-6 place-items-center disabled:opacity-40"
              aria-label="Next photo"
              :disabled="imageIndex === images.length - 1"
              @click="showImage(imageIndex + 1)"
            >
              <svg
                viewBox="0 0 24 24"
                class="size-4"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="m9 5 6 7-6 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div
          v-if="images.length > 1"
          ref="thumbnails"
          class="relative mx-auto mt-5 flex max-w-[362px] gap-3 overflow-x-auto p-0.5 [scrollbar-width:none]"
        >
          <button
            v-for="(image, index) in images"
            :key="image"
            class="size-16 shrink-0 rounded-xl"
            :class="
              index === imageIndex ? 'ring-2 ring-emerald-600' : 'opacity-50 hover:opacity-100'
            "
            :aria-label="`Photo ${index + 1}`"
            @click="showImage(index)"
          >
            <img :src="image" alt="" class="size-full rounded-xl object-cover" />
          </button>
        </div>
      </div>

      <!-- Product info -->
      <div class="lg:pt-6">
        <span
          v-if="product.label"
          class="mb-4 inline-grid h-6 place-items-center rounded-md px-1.5 text-xs font-bold uppercase"
          :class="
            product.label === 'sale' ? 'bg-sale/15 text-[#b71d18]' : 'bg-new/15 text-[#006c9c]'
          "
        >
          {{ product.label }}
        </span>
        <p class="text-xs leading-[18px] font-bold text-[#22c55e] uppercase">In stock</p>
        <h1 class="mt-4 text-xl leading-[30px] font-bold">{{ product.name }}</h1>

        <div class="mt-4 flex items-center gap-2 leading-[22px] text-muted">
          <div class="relative text-gray-300" role="img" :aria-label="`${rating} out of 5 stars`">
            <div class="flex">
              <svg
                v-for="star in 5"
                :key="star"
                viewBox="0 0 24 24"
                class="size-5"
                fill="currentColor"
              >
                <path
                  d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z"
                />
              </svg>
            </div>
            <div
              class="absolute inset-0 flex overflow-hidden text-[#ffab00]"
              :style="{ width: rating * 20 + '%' }"
            >
              <svg
                v-for="star in 5"
                :key="star"
                viewBox="0 0 24 24"
                class="size-5 shrink-0"
                fill="currentColor"
              >
                <path
                  d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z"
                />
              </svg>
            </div>
          </div>
          ({{ reviews }} reviews)
        </div>

        <p class="mt-4 text-xl leading-[30px] font-bold">
          <span v-if="product.oldPrice" class="mr-1 font-medium text-muted line-through">
            ${{ product.oldPrice.toFixed(2) }}
          </span>
          ${{ product.price.toFixed(2) }}
        </p>
        <p class="mt-4 leading-[22px] text-[#637381]">{{ description }}</p>

        <hr class="my-6 border-dashed border-gray-200" />

        <div class="flex justify-between">
          <h2 class="leading-[22px] font-semibold">Color</h2>
          <div class="flex items-center">
            <button
              v-for="item in product.colors"
              :key="item"
              class="grid size-9 place-items-center"
              :aria-label="`Color ${item}`"
              :aria-pressed="color === item"
              @click="color = item"
            >
              <span
                class="grid place-items-center rounded-full border border-gray-400/20"
                :class="color === item ? 'size-7' : 'size-5'"
                :style="{
                  backgroundColor: item,
                  boxShadow: color === item ? `4px 4px 8px 0 ${item}80` : 'none',
                }"
              >
                <svg
                  v-if="color === item"
                  viewBox="0 0 24 24"
                  class="size-4"
                  fill="none"
                  :stroke="['#ffffff', '#ffc0cb', '#ffc107'].includes(item) ? '#1c252e' : '#ffffff'"
                  stroke-width="2.5"
                >
                  <path d="m6 12.500 4 4 8-9" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        <div class="mt-6 flex justify-between">
          <h2 class="leading-[22px] font-semibold">Size</h2>
          <div class="text-right">
            <div class="relative">
              <select
                v-model="size"
                aria-label="Size"
                class="h-10 w-22 cursor-pointer appearance-none rounded-lg border border-gray-200 px-3 text-[15px] outline-none focus:border-ink"
              >
                <option v-for="item in sizes" :key="item" :value="item">{{ item }}</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                class="pointer-events-none absolute top-3 right-3 size-4"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="m5 9 7 6 7-6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <a href="#" class="mt-2 inline-block text-xs leading-[18px] underline">Size chart</a>
          </div>
        </div>

        <div class="mt-6 flex justify-between">
          <h2 class="leading-[22px] font-semibold">Quantity</h2>
          <div class="text-right">
            <div class="flex h-8 w-28 overflow-hidden rounded-lg border border-gray-200">
              <button
                class="grid w-8 place-items-center disabled:opacity-40"
                aria-label="Less"
                :disabled="quantity === 1"
                @click="quantity--"
              >
                <svg viewBox="0 0 24 24" class="size-4" stroke="currentColor" stroke-width="2.5">
                  <path d="M3 12h18" stroke-linecap="round" />
                </svg>
              </button>
              <span class="grid flex-1 place-items-center bg-gray-100 font-semibold">{{
                quantity
              }}</span>
              <button
                class="grid w-8 place-items-center disabled:opacity-40"
                aria-label="More"
                :disabled="quantity === available"
                @click="quantity++"
              >
                <svg viewBox="0 0 24 24" class="size-4" stroke="currentColor" stroke-width="2.5">
                  <path d="M3 12h18M12 3v18" stroke-linecap="round" />
                </svg>
              </button>
            </div>
            <p class="mt-2 text-xs leading-[18px] text-[#637381]">Available: {{ available }}</p>
          </div>
        </div>

        <hr class="my-6 border-dashed border-gray-200" />

        <div class="grid grid-cols-2 gap-4 text-[15px] font-bold">
          <button
            class="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#ffab00] hover:bg-[#e69a00]"
            @click="addToCart"
          >
            <svg viewBox="0 0 24 24" class="size-6" fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M2 3.200a1 1 0 0 1 1-1h1.200c1 0 1.800.7 2 1.600L6.400 5H20a1.500 1.500 0 0 1 1.500 1.800l-1.200 7a2 2 0 0 1-2 1.700H8.400a2 2 0 0 1-2-1.600L4.300 4.200H3a1 1 0 0 1-1-1M13 7h1.500v2.500H17V11h-2.500v2.500H13V11h-2.500V9.500H13z"
              />
              <circle cx="9" cy="19.500" r="1.800" />
              <circle cx="17.500" cy="19.500" r="1.800" />
            </svg>
            {{ added ? 'Added!' : 'Add to cart' }}
          </button>
          <button class="h-12 rounded-lg bg-ink text-white hover:bg-gray-700" @click="buyNow">
            Buy now
          </button>
        </div>

        <div class="mt-6 flex justify-center gap-6 leading-[22px] font-medium text-[#637381]">
          <button class="flex items-center gap-2 hover:text-ink">
            <svg viewBox="0 0 24 24" class="size-4" stroke="currentColor" stroke-width="2">
              <path d="M3 12h18M12 3v18" stroke-linecap="round" />
            </svg>
            Compare
          </button>
          <button
            class="flex items-center gap-2 hover:text-ink"
            :class="{ 'text-sale': favorite }"
            :aria-pressed="favorite"
            @click="favorite = !favorite"
          >
            <svg viewBox="0 0 24 24" class="size-4" fill="currentColor">
              <path
                d="M12 21.500S1.500 15 1.500 8.300A5.600 5.600 0 0 1 12 5.500a5.600 5.600 0 0 1 10.500 2.800C22.500 15 12 21.500 12 21.500"
              />
            </svg>
            Favorite
          </button>
          <button class="flex items-center gap-2 hover:text-ink">
            <svg
              viewBox="0 0 24 24"
              class="size-4"
              fill="currentColor"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="m6 12 12-7M6 12l12 7" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="5" r="3" />
              <circle cx="18" cy="19" r="3" />
            </svg>
            Share
          </button>
        </div>
      </div>
    </div>

    <!-- Features -->
    <div class="my-20 grid gap-10 text-center md:grid-cols-3">
      <div v-for="feature in features" :key="feature.title">
        <svg viewBox="0 0 24 24" class="mx-auto size-8 text-[#00a76f]" fill="currentColor">
          <path
            v-if="feature.icon === 'badge'"
            d="m12 2 2.900 2.100 3.500 0 1.100 3.400 2.800 2.100L21.200 13l1.100 3.400-2.800 2.100-1.100 1.500-3.500 0L12 22l-2.900-2-3.500 0-1.100-1.500-2.800-2.100L2.800 13 1.700 9.600l2.800-2.100 1.100-3.400 3.500 0z"
          />
          <circle v-else-if="feature.icon === 'clock'" cx="12" cy="12" r="10" />
          <path
            v-else
            d="M12 1.800 3.500 5v6.500c0 5 3.500 8.700 8.500 10.700 5-2 8.500-5.700 8.500-10.700V5z"
          />
          <path
            :d="
              feature.icon === 'clock'
                ? 'M12 7.500V12l2.500 2.500'
                : 'm8.500 12.300 2.500 2.500 4.500-5'
            "
            fill="none"
            stroke="white"
            stroke-width="1.800"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <h2 class="mt-8 text-base leading-6 font-semibold">{{ feature.title }}</h2>
        <p class="mx-auto mt-2 max-w-[250px] leading-[22px] text-[#637381]">{{ feature.text }}</p>
      </div>
    </div>

    <!-- Description and reviews -->
    <div class="rounded-2xl shadow-card">
      <div class="flex gap-10 border-b border-gray-100 px-6">
        <button
          class="-mb-px h-12 border-b-2"
          :class="
            tab === 'description'
              ? 'border-ink font-semibold'
              : 'border-transparent font-medium text-[#637381]'
          "
          @click="tab = 'description'"
        >
          Description
        </button>
        <button
          class="-mb-px h-12 border-b-2"
          :class="
            tab === 'reviews'
              ? 'border-ink font-semibold'
              : 'border-transparent font-medium text-[#637381]'
          "
          @click="tab = 'reviews'"
        >
          Reviews (8)
        </button>
      </div>

      <div v-if="tab === 'description'" class="px-6 pt-12 pb-10 leading-[22px]">
        <h2 class="text-lg leading-7 font-semibold">Specifications</h2>
        <table class="mt-4 w-full max-w-[640px]">
          <tbody>
            <tr v-for="item in specifications" :key="item.name">
              <th
                class="w-[44%] border border-gray-200 px-4 py-2 text-left font-normal text-[#637381]"
              >
                {{ item.name }}
              </th>
              <td class="border border-gray-200 px-4 py-2">{{ item.value }}</td>
            </tr>
          </tbody>
        </table>

        <h2 class="mt-6 text-lg leading-7 font-semibold">Product details</h2>
        <ul class="mt-3 list-disc space-y-1.5 pl-4">
          <li v-for="item in details" :key="item">{{ item }}</li>
        </ul>

        <h2 class="mt-6 text-lg leading-7 font-semibold">Benefits</h2>
        <ul class="mt-3 list-disc space-y-1.5 pl-4">
          <li v-for="item in benefits" :key="item">{{ item }}</li>
        </ul>

        <h2 class="mt-6 text-lg leading-7 font-semibold">Delivery and returns</h2>
        <p class="mt-2">Your order of $200 or more gets free standard delivery.</p>
        <ul class="mt-6 list-disc space-y-1.5 pl-4">
          <li>Standard delivered 4-5 Business Days</li>
          <li>Express delivered 2-4 Business Days</li>
        </ul>
        <p class="mt-4">
          Orders are processed and delivered Monday-Friday (excluding public holidays)
        </p>
      </div>

      <p v-else class="px-6 py-16 text-center text-[#637381]">Reviews will be shown here.</p>
    </div>
  </main>

  <main v-else class="px-6 py-40 text-center">
    <h1 class="text-2xl font-bold">Product not found</h1>
    <NuxtLink to="/" class="mt-4 inline-block underline">Back to the shop</NuxtLink>
  </main>
</template>
