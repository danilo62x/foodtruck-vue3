<template>
  <div>
    <PageHeader :title="t('kds.title')" :subtitle="t('kds.subtitle')" />

    <div class="mb-5">
      <FilterBar
        :query="query"
        :search-placeholder="t('kds.searchPlaceholder')"
        :segments="[{ value: 'type', active: typeFilter, onChange: (v) => (typeFilter = v as OrderType | 'all'), options: typeOptions }]"
        @update:query="query = $event"
      />
    </div>

    <div class="flex gap-4 overflow-x-auto pb-4">
      <div
        v-for="status in ORDER_FLOW"
        :key="status"
        class="flex w-80 shrink-0 flex-col rounded-2xl border border-themed surface-card p-3"
      >
        <div class="mb-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span
              class="flex h-7 w-7 items-center justify-center rounded-lg"
              :style="{ backgroundColor: `${STATUS_META[status].color}1a`, color: STATUS_META[status].color }"
            >
              <IconBase :name="STATUS_META[status].icon" :size="15" />
            </span>
            <span class="text-sm font-semibold text-heading">{{ t(`orderStatus.${status}`) }}</span>
          </div>
          <span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted dark:bg-gray-800">{{ grouped[status].length }}</span>
        </div>

        <div class="flex flex-1 flex-col gap-3 overflow-y-auto no-scrollbar" style="min-height: 80px">
          <OrderCard
            v-for="order in grouped[status]"
            :key="order.code"
            :order="order"
            @advance="handleAdvance"
            @call="handleCall"
          />
          <div
            v-if="grouped[status].length === 0"
            class="flex flex-1 items-center justify-center rounded-xl border border-dashed border-themed py-8 text-xs text-muted"
          >
            {{ t('kds.emptyColumn') }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { useUiStore } from '@/stores/ui'
import { filterOrders, ordersByStatus } from '@/data/query'
import { ORDER_FLOW, STATUS_META } from '@/data/orders'
import type { Order, OrderType } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import OrderCard from '@/components/foodtruck/OrderCard.vue'
import FilterBar from '@/components/foodtruck/FilterBar.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('kds.title')))
const shop = useShopStore()
const ui = useUiStore()

const query = ref('')
const typeFilter = ref<OrderType | 'all'>('all')

const filtered = computed(() => filterOrders(shop.orders, { query: query.value, type: typeFilter.value }))
const grouped = computed(() => ordersByStatus(filtered.value))

const typeOptions = computed(() => [
  { value: 'all', label: t('kds.allTypes') },
  { value: 'balcao', label: t('orderType.balcao') },
  { value: 'retirada', label: t('orderType.retirada') },
])

function handleAdvance(code: string) {
  shop.advanceOrderStatus(code)
  ui.notifySuccess(t('kds.advanced', { code }))
}

function handleCall(order: Order) {
  ui.notifySuccess(t('kds.called', { senha: order.senha }))
}
</script>
