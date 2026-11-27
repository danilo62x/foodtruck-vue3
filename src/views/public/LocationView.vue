<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-8 text-center">
      <span class="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-600 dark:text-brand-400">
        <IconBase name="truck" :size="14" /> {{ t('location.badge') }}
      </span>
      <h1 class="mt-4 text-title-sm font-bold text-heading">{{ t('location.title') }}</h1>
      <p class="mt-2 text-sm text-muted">{{ t('location.subtitle') }}</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <LocationCard :stop="today" today />
      <div class="surface-card relative flex min-h-56 items-center justify-center overflow-hidden rounded-2xl border">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(70,95,255,0.12),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(247,144,9,0.12),transparent_55%)]" />
        <div class="relative flex flex-col items-center gap-2 text-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
            <IconBase name="map-pin" :size="26" />
          </span>
          <p class="text-sm font-semibold text-heading">{{ today.place }}</p>
          <p class="text-xs text-muted">{{ today.mapLabel }}</p>
          <a href="#" class="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700">
            <IconBase name="link" :size="13" /> {{ t('location.openMap') }}
          </a>
        </div>
      </div>
    </div>

    <section class="mt-12">
      <h2 class="mb-5 text-lg font-bold text-heading">{{ t('location.weekTitle') }}</h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <LocationCard v-for="stop in shop.stops" :key="stop.id" :stop="stop" :today="stop.id === today.id" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { todayLocation } from '@/data/query'
import LocationCard from '@/components/foodtruck/LocationCard.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('nav.location')))
const shop = useShopStore()
const today = computed(() => todayLocation(shop.stops))
</script>
