<script>
export default {
  props: {
    product: { type: Object, required: true },
  },
}
</script>

<template>
  <article class="relative rounded-2xl bg-white shadow-card">
    <div class="relative p-2 pb-0">
      <img
        :src="`/products/${product.id}.webp`"
        :alt="product.name"
        class="aspect-square w-full rounded-xl object-cover"
      />
      <span
        v-if="product.label"
        class="absolute top-4 right-4 grid h-6 place-items-center rounded-md px-1.5 text-xs font-bold text-white uppercase"
        :class="product.label === 'sale' ? 'bg-sale' : 'bg-new'"
      >
        {{ product.label }}
      </span>
    </div>

    <div class="p-6">
      <h2 class="truncate leading-[22px] font-semibold">
        <NuxtLink
          :to="`/product/${product.id}`"
          class="after:absolute after:inset-0 after:rounded-2xl"
          >{{ product.name }}</NuxtLink
        >
      </h2>

      <div class="mt-5 flex items-center justify-between">
        <div class="-ml-1 flex items-center">
          <span
            v-for="color in product.colors.slice(0, 3)"
            :key="color"
            class="-mr-1 size-3.5 rounded-full border border-white shadow-[inset_-1px_1px_2px_rgb(145_158_171/0.24)]"
            :style="{ backgroundColor: color }"
          />
          <span v-if="product.colors.length > 3" class="ml-1.5 font-medium"
            >+{{ product.colors.length - 3 }}</span
          >
        </div>

        <p class="text-base font-semibold">
          <span v-if="product.oldPrice" class="mr-1 font-medium text-muted line-through"
            >${{ product.oldPrice.toFixed(2) }}</span
          >
          <span>${{ product.price.toFixed(2) }}</span>
        </p>
      </div>
    </div>
  </article>
</template>
