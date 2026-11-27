<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full font-medium"
    :class="pad"
    :style="{ backgroundColor: `${meta.color}1a`, color: meta.color }"
  >
    <IconBase :name="meta.icon" :size="size === 'sm' ? 12 : 14" :stroke-width="2.2" />
    {{ t(`orderStatus.${status}`) }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { OrderStatus } from '@/data/types'
import { STATUS_META } from '@/data/orders'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    status: OrderStatus
    size?: 'sm' | 'md'
  }>(),
  { size: 'md' }
)

const { t } = useI18n()
const meta = computed(() => STATUS_META[props.status])
const pad = computed(() => (props.size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'))
</script>
