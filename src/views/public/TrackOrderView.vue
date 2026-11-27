<template>
  <div v-if="!order" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="search" :title="t('track.notFound')" :description="t('track.notFoundDesc')">
      <template #action>
        <RouterLink to="/cardapio" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('nav.menu') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="surface-card mb-6 flex flex-col items-center gap-2 rounded-2xl border bg-gradient-to-br from-brand-50 to-white p-8 text-center dark:from-brand-500/10 dark:to-transparent">
      <p class="text-sm font-medium text-muted">{{ t('track.yourSenha') }}</p>
      <p class="text-title-xl font-bold text-brand-600 dark:text-brand-400">{{ order.senha }}</p>
      <p class="text-sm text-muted">{{ t('track.senhaHint') }}</p>
    </div>

    <div class="surface-card rounded-2xl border p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-themed pb-5">
        <div>
          <p class="text-sm text-muted">{{ t('track.orderCode') }}</p>
          <h1 class="text-title-sm font-bold text-heading">{{ order.code }}</h1>
        </div>
        <div class="text-right">
          <p class="flex items-center gap-1.5 text-sm font-medium text-brand-600">
            <IconBase name="clock" :size="16" /> {{ t('track.eta', { min: order.etaMinutes }) }}
          </p>
          <p class="mt-0.5 text-xs text-muted">{{ formatTime(order.createdAt, locale) }}</p>
        </div>
      </div>

      <div class="grid gap-8 pt-6 lg:grid-cols-2">
        <div>
          <h2 class="mb-5 text-base font-semibold text-heading">{{ t('track.statusTitle') }}</h2>
          <OrderStatusTimeline :status="order.status" />
        </div>

        <div>
          <h2 class="mb-4 text-base font-semibold text-heading">{{ t('track.itemsTitle') }}</h2>
          <ul class="space-y-3">
            <li v-for="(line, i) in order.lines" :key="i" class="flex justify-between gap-3 text-sm">
              <div>
                <span class="font-medium text-heading">{{ line.qty }}× {{ t(`menu.items.${line.nameKey}.name`) }}</span>
                <span v-if="describeLine(t, line)" class="block text-xs text-muted">+ {{ describeLine(t, line) }}</span>
                <span v-if="line.note" class="block text-xs italic text-muted">“{{ line.note }}”</span>
              </div>
              <span class="font-medium text-heading">{{ formatCurrency(line.unitPrice * line.qty, locale) }}</span>
            </li>
          </ul>

          <div class="mt-5 flex items-center justify-between border-t border-themed pt-4 text-base">
            <span class="font-semibold text-heading">{{ t('cart.total') }}</span>
            <span class="font-bold text-heading">{{ formatCurrency(order.total, locale) }}</span>
          </div>

          <div class="mt-5 space-y-1.5 rounded-xl bg-gray-50 p-4 text-sm dark:bg-gray-900/40">
            <p class="flex items-center gap-2 text-muted">
              <IconBase :name="order.type === 'retirada' ? 'shopping-bag' : 'utensils'" :size="15" /> {{ t(`orderType.${order.type}`) }}
            </p>
            <p class="flex items-center gap-2 text-muted"><IconBase name="user" :size="15" /> {{ order.customer }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 text-center">
      <RouterLink to="/cardapio" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('track.orderMore') }}</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { formatCurrency, formatTime } from '@/lib/format'
import { describeLine } from '@/lib/cartLabels'
import OrderStatusTimeline from '@/components/foodtruck/OrderStatusTimeline.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const route = useRoute()
const shop = useShopStore()

const order = computed(() => shop.orders.find((o) => o.code === route.params.code))

usePageTitle(computed(() => (route.params.code ? `${t('track.title')} ${route.params.code}` : t('track.title'))))
</script>
