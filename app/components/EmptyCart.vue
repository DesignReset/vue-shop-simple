<template>
  <div class="text-center text-muted">
    <svg viewBox="0 0 180 160" class="mx-auto h-40 w-[180px]" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="basket-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d3d9df" />
          <stop offset="1" stop-color="#c4cdd5" />
        </linearGradient>
        <linearGradient id="basket-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#eceff2" />
          <stop offset="1" stop-color="#dfe3e8" />
        </linearGradient>
        <radialGradient id="basket-shadow">
          <stop offset="0" stop-color="#919eab" stop-opacity=".25" />
          <stop offset="1" stop-color="#919eab" stop-opacity="0" />
        </radialGradient>
      </defs>

      <circle cx="104" cy="98" r="54" fill="url(#basket-shadow)" />
      <path
        d="m58.500 45.500 20 18.500M121.500 45.500l-20 18.500"
        stroke="#e3e7ea"
        stroke-width="14"
        stroke-linecap="round"
      />
      <path d="M52 76h76l-6 34q-1.500 10-12 10H70q-10.500 0-12-10z" fill="url(#basket-body)" />
      <rect x="47" y="62" width="86" height="17" rx="6" fill="url(#basket-rim)" />
      <path
        d="m71 92 1.500 12.500M90 92v12.500M109 92l-1.500 12.500"
        stroke="#f1f3f5"
        stroke-width="8.500"
        stroke-linecap="round"
      />

      <g stroke="#c4cdd5" stroke-width="1.500" stroke-linejoin="round">
        <circle cx="82.500" cy="24.500" r="2.500" />
        <circle cx="139" cy="52.500" r="2.500" />
        <circle cx="93" cy="141.500" r="2.500" />
        <path d="m142.500 127 5-1.500-.5 5z" />
        <g opacity=".6">
          <circle cx="26.500" cy="97" r="2.500" />
          <path
            d="m126 16.500 4.500 4.500m0-4.500-4.500 4.500M38 114.500l4.500 4.500m0-4.500-4.500 4.500M145.500 89.500l5-1.500-.5 5z"
          />
        </g>
      </g>
    </svg>

    <h3 class="mt-2 text-lg leading-7 font-semibold">Cart is empty!</h3>
    <p class="mt-2 leading-[22px]">Look like you have no items in your shopping cart.</p>
  </div>
</template>
