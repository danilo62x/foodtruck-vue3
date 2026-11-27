<template>
  <div class="surface-card rounded-xl border p-4 shadow-theme-xs">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="flex h-7 min-w-7 items-center justify-center rounded-lg bg-brand-50 px-1.5 text-sm font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
          {{ order.senha }}
        </span>
        <span class="text-sm font-bold text-heading">{{ order.code }}</span>
      </div>
      <span class="text-xs text-muted">{{ formatTime(order.createdAt, locale) }}</span>
    </div>

    <p class="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
      <IconBase :name="order.type === 'retirada' ? 'shopping-bag' : 'utensils'" :size="13" />
      {{ t(`orderType.${order.type}`) }} · {{ order.customer }}
    </p>

    <ul class="mt-3 space-y-1.5">
      <li v-for="(line, i) in order.lines" :key="i" class="text-sm text-body">
        <span class="font-medium text-heading">{{ line.qty }}×</span> {{ t(`menu.items.${line.nameKey}.name`) }}
        <span v-if="describeLine(t, line)" class="block pl-5 text-xs text-muted">+ {{ describeLine(t, line) }}</span>
        <span v-if="line.note" class="block pl-5 text-xs italic text-muted">“{{ line.note }}”</span>
      </li>
    </ul>

    <div class="mt-3 flex items-center justify-between border-t border-themed pt-3">
      <StatusPill :status="order.status" size="sm" />
      <span class="text-sm font-bold text-heading">{{ formatCurrency(order.total, locale) }}</span>
    </div>

    <div class="mt-3 flex gap-2">
      <button
        v-if="order.status === 'pronto'"
        type="button"
        class="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-success-500 text-sm font-medium text-success-600 transition hover:bg-success-50 dark:hover:bg-success-500/10"
        @click="emit('call', order)"
      >
        <IconBase name="bell" :size="15" /> {{ t('kds.callSenha', { senha: order.senha }) }}
      </button>
      <button
        v-if="next"
        type="button"
        class="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="emit('advance', order.code)"
      >
        {{ t('kds.advanceTo', { status: t(`orderStatus.${next}`) }) }}
        <IconBase name="arrow-right" :size="15" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Order } from '@/data/types'
import { nextStatus } from '@/data/orders'
import { formatCurrency, formatTime } from '@/lib/format'
import { describeLine } from '@/lib/cartLabels'
import IconBase from '@/components/ui/IconBase.vue'
import StatusPill from './StatusPill.vue'

const props = defineProps<{ order: Order }>()
const emit = defineEmits<{ advance: [code: string]; call: [order: Order] }>()

const { t, locale } = useI18n()
const next = computed(() => nextStatus(props.order.status))
</script>
