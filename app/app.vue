<script>
export default {
  // SEO tags shared by every page
  setup() {
    const route = useRoute()
    const { siteName, siteUrl } = useRuntimeConfig().public
    const pageUrl = () => siteUrl + (route.path === '/' ? '/' : route.path.replace(/\/+$/, ''))

    useHead({
      titleTemplate: (title) => (title ? `${title} | ${siteName}` : siteName),
      link: [{ rel: 'canonical', href: pageUrl }],
    })

    useSeoMeta({
      ogSiteName: siteName,
      ogType: 'website',
      ogUrl: pageUrl,
      twitterCard: 'summary_large_image',
    })
  },
}
</script>

<template>
  <div class="min-h-screen bg-white font-sans text-sm text-ink">
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </div>
</template>
