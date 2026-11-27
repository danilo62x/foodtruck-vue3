<template>
  <ol class="relative space-y-6">
    <li v-for="(s, i) in flow" :key="s" class="relative flex gap-4">
      <span
        v-if="i !== flow.length - 1"
        class="absolute left-[19px] top-10 h-[calc(100%-8px)] w-0.5"
        :class="i < currentIdx ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'"
      />
      <span
        class="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition"
        :class="[
          i <= currentIdx
            ? 'border-brand-500 bg-brand-500 text-white'
            : 'border-gray-300 bg-card-bg text-gray-400 dark:border-gray-700',
          i === currentIdx ? 'ring-4 ring-brand-500/20' : '',
        ]"
      >
        <IconBase :name="i < currentIdx ? 'check' : STATUS_META[s].icon" :size="18" :stroke-width="2.2" />
      </span>
      <div class="pt-1.5">
        <p class="text-sm font-semibold" :class="i <= currentIdx ? 'text-heading' : 'text-muted'">
          {{ t(`orderStatus.${s}`) }}
        </p>
        <p class="text-xs text-muted">{{ t(`orderStatusDesc.${s}`) }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { OrderStatus } from '@/data/types'
import { ORDER_FLOW, STATUS_META } from '@/data/orders'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ status: OrderStatus }>()

const { t } = useI18n()
const flow = ORDER_FLOW
const currentIdx = computed(() => flow.indexOf(props.status))
</script>
