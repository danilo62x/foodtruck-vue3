<template>
  <div
    class="surface-card rounded-2xl border p-5 transition"
    :class="today ? 'border-brand-500 ring-2 ring-brand-500/15' : 'hover:shadow-theme-md'"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="flex items-center gap-3">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase name="map-pin" :size="22" />
        </span>
        <div>
          <p class="text-xs font-medium uppercase tracking-wide text-muted">{{ t(`days.${stop.day}`) }}</p>
          <h3 class="text-sm font-semibold text-heading">{{ stop.place }}</h3>
        </div>
      </div>
      <span
        v-if="today"
        class="rounded-full bg-brand-500 px-2.5 py-1 text-[10px] font-semibold uppercase text-white"
      >
        {{ t('location.today') }}
      </span>
    </div>

    <ul class="mt-4 space-y-1.5 text-sm text-muted">
      <li class="flex items-center gap-2"><IconBase name="map-pin" :size="15" /> {{ stop.area }}</li>
      <li class="flex items-center gap-2"><IconBase name="clock" :size="15" /> {{ stop.from }} – {{ stop.to }}</li>
      <li class="flex items-center gap-2"><IconBase name="truck" :size="15" /> {{ stop.mapLabel }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { TruckStop } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

withDefaults(defineProps<{ stop: TruckStop; today?: boolean }>(), { today: false })

const { t } = useI18n()
</script>
