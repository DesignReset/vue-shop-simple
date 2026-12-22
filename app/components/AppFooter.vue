<script>
export default {
  data() {
    return {
      columns: [
        { title: 'Minimal', links: ['About us', 'Contact us', 'FAQs'] },
        { title: 'Legal', links: ['Terms and condition', 'Privacy policy'] },
        { title: 'Contact', links: ['support@minimals.cc'] },
      ],
    }
  },
}
</script>

<template>
  <footer class="border-t border-gray-100">
    <div class="mx-auto max-w-[1200px] px-6 pt-22 pb-10">
      <AppLogo />

      <div class="mt-7 grid gap-10 md:grid-cols-2 md:gap-0">
        <div>
          <p class="max-w-[270px] leading-[22px]">
            The starting point for your next project with Minimal UI Kit, built on the newest
            version of Material-UI ©, ready to be customized to your style.
          </p>

          <div class="mt-8 flex gap-4 pl-2">
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" class="size-5" fill="#1877f2">
                <path
                  d="M14 22v-8.500h3l.5-3.500H14V7.800c0-1 .5-1.900 2-1.900h1.700V2.900S16.200 2.600 14.700 2.600c-3 0-4.900 1.800-4.900 5V10H6.500v3.500h3.300V22z"
                />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg
                viewBox="0 0 24 24"
                class="size-5"
                fill="none"
                stroke="#e02d69"
                stroke-width="2.200"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17" cy="7" r=".6" fill="#e02d69" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" class="size-5" fill="#0a66c2">
                <path
                  d="M3 9h4v12H3zM5 3a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 5 3m4.500 6h3.800v1.700c.6-1 1.900-2 3.900-2 4 0 4.800 2.500 4.800 5.900V21h-4v-5.700c0-1.400 0-3.100-1.900-3.100s-2.200 1.500-2.200 3V21H9.500z"
                />
              </svg>
            </a>
            <a href="#" aria-label="X">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor">
                <path d="M4 4h4l12 16h-4z" stroke-width="1.800" />
                <path d="m19.500 3.500-7 7.500M4.500 20.500l7-7.500" stroke-width="2" />
              </svg>
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-0">
          <div v-for="column in columns" :key="column.title">
            <h2 class="text-xs leading-[18px] font-bold uppercase">{{ column.title }}</h2>
            <ul class="mt-4 space-y-4">
              <li v-for="link in column.links" :key="link">
                <a href="#" class="hover:underline">{{ link }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p class="mt-20">© All rights reserved.</p>
    </div>
  </footer>
</template>
