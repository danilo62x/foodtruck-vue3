<template>
  <div class="flex min-h-screen flex-col" style="background-color: var(--tx-body-bg)">
    <PublicNavbar />
    <main class="flex-1">
      <RouterView />
    </main>
    <PublicFooter />
    <CartDrawer />
    <ToastStack />
    <CookieBanner />
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import PublicNavbar from './PublicNavbar.vue'
import PublicFooter from './PublicFooter.vue'
import CartDrawer from '@/components/foodtruck/CartDrawer.vue'
import ToastStack from '@/components/ui/ToastStack.vue'
import CookieBanner from '@/components/ui/CookieBanner.vue'

const route = useRoute()

watch(
  () => route.path,
  () => window.scrollTo({ top: 0 })
)
</script>
