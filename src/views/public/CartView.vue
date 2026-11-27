<template>
  <div v-if="cart.items.length === 0" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="cart" :title="t('cart.empty')" :description="t('cart.emptyDesc')">
      <template #action>
        <RouterLink to="/cardapio" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('cart.browseMenu') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="mb-6 text-title-sm font-bold text-heading">{{ t('cart.title') }}</h1>

    <div class="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div class="space-y-4">
        <div class="surface-card flex gap-2 rounded-2xl border p-2">
          <button
            v-for="type in types"
            :key="type"
            type="button"
            class="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition"
            :class="cart.orderType === type ? 'bg-brand-500 text-white' : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
            @click="cart.setOrderType(type)"
          >
            <IconBase :name="type === 'retirada' ? 'shopping-bag' : 'utensils'" :size="16" />
            {{ t(`orderType.${type}`) }}
          </button>
        </div>

        <div v-for="item in cart.items" :key="item.id" class="surface-card flex gap-4 rounded-2xl border p-4">
          <RouterLink :to="`/item/${item.slug}`" class="shrink-0">
            <img :src="item.image" :alt="t(`menu.items.${item.nameKey}.name`)" class="h-24 w-24 rounded-xl border border-themed object-cover" />
          </RouterLink>
          <div class="flex flex-1 flex-col">
            <div class="flex justify-between gap-2">
              <RouterLink :to="`/item/${item.slug}`" class="font-semibold text-heading hover:text-brand-600">
                {{ t(`menu.items.${item.nameKey}.name`) }}
              </RouterLink>
              <button type="button" class="text-gray-400 hover:text-error-500" :aria-label="t('common.delete')" @click="cart.removeItem(item.id)">
                <IconBase name="trash" :size="18" />
              </button>
            </div>
            <p v-if="describeConfig(t, item.addOns)" class="mt-0.5 text-xs text-muted">+ {{ describeConfig(t, item.addOns) }}</p>
            <p v-if="item.note" class="text-xs italic text-muted">“{{ item.note }}”</p>
            <div class="mt-auto flex items-center justify-between pt-3">
              <QuantityStepper :value="item.qty" :min="1" :max="20" @update:value="cart.setQty(item.id, $event)" />
              <span class="font-semibold text-heading">{{ formatCurrency(item.unitPrice * item.qty, locale) }}</span>
            </div>
          </div>
        </div>
      </div>

      <aside class="surface-card h-fit rounded-2xl border p-6">
        <h2 class="text-lg font-semibold text-heading">{{ t('cart.summary') }}</h2>

        <div class="mt-4">
          <label for="customer" class="mb-1.5 block text-sm font-medium text-heading">{{ t('cart.customerName') }}</label>
          <input
            id="customer"
            v-model="customer"
            :placeholder="t('cart.customerPlaceholder')"
            class="focus-ring h-11 w-full rounded-lg border border-themed bg-transparent px-3 text-sm text-body placeholder:text-muted"
          />
          <p class="mt-1.5 text-xs text-muted">{{ t('cart.customerHint') }}</p>
        </div>

        <dl class="mt-5 space-y-2.5 border-t border-themed pt-4 text-sm">
          <div class="flex justify-between">
            <dt class="text-muted">{{ t(`orderType.${cart.orderType}`) }}</dt>
            <dd class="font-medium text-heading">{{ cart.orderType === 'retirada' ? t('cart.pickupNote') : t('cart.counterNote') }}</dd>
          </div>
        </dl>

        <div class="mt-4 flex items-center justify-between border-t border-themed pt-4">
          <span class="text-base font-semibold text-heading">{{ t('cart.total') }}</span>
          <span class="text-xl font-bold text-heading">{{ formatCurrency(cart.total, locale) }}</span>
        </div>

        <button
          type="button"
          :disabled="submitting"
          class="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
          @click="handlePlaceOrder"
        >
          {{ t('cart.placeOrder') }} <IconBase name="arrow-right" :size="18" />
        </button>
        <RouterLink to="/cardapio" class="mt-2 flex h-11 items-center justify-center rounded-xl text-sm font-medium text-muted hover:text-heading">
          {{ t('cart.browseMenu') }}
        </RouterLink>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useCartStore } from '@/stores/cart'
import { useShopStore } from '@/stores/shop'
import { useUiStore } from '@/stores/ui'
import { formatCurrency } from '@/lib/format'
import { describeConfig } from '@/lib/cartLabels'
import type { OrderType } from '@/data/types'
import QuantityStepper from '@/components/ui/QuantityStepper.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('nav.cart')))
const router = useRouter()
const cart = useCartStore()
const shop = useShopStore()
const ui = useUiStore()

const types: OrderType[] = ['balcao', 'retirada']
const customer = ref('')
const submitting = ref(false)

function handlePlaceOrder() {
  submitting.value = true
  const order = shop.placeOrder({ customer: customer.value.trim(), type: cart.orderType, lines: cart.items, total: cart.total })
  cart.setLastOrderCode(order.code)
  cart.clear()
  ui.notify(t('cart.orderPlaced', { senha: order.senha }), 'success')
  router.push(`/pedido/${order.code}`)
}
</script>
