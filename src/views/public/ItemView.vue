<template>
  <div v-if="!item" class="mx-auto max-w-3xl px-4 py-20">
    <EmptyState icon="search" :title="t('menu.notFound')">
      <template #action>
        <RouterLink to="/cardapio" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('nav.menu') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('nav.home'), href: '/' },
        { label: t('nav.menu'), href: '/cardapio' },
        { label: t(`menu.items.${item.slug}.name`) },
      ]"
    />

    <div class="mt-6 grid gap-8 lg:grid-cols-2">
      <div class="relative overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800">
        <img :src="item.image" :alt="t(`menu.items.${item.slug}.name`)" class="aspect-[4/3] w-full object-cover" />
        <div class="absolute left-4 top-4 flex gap-1.5">
          <span
            v-for="tag in item.tags"
            :key="tag"
            class="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-700 dark:bg-gray-dark/90 dark:text-gray-200"
          >
            {{ t(`tags.${tag}`) }}
          </span>
        </div>
      </div>

      <div>
        <h1 class="text-title-sm font-bold text-heading">{{ t(`menu.items.${item.slug}.name`) }}</h1>
        <p class="mt-4 text-sm text-body">{{ t(`menu.items.${item.slug}.desc`) }}</p>
        <p class="mt-4 text-2xl font-bold text-heading">{{ formatCurrency(item.price, locale) }}</p>

        <div v-if="item.addOns.length > 0" class="mt-6">
          <p class="mb-2 text-sm font-semibold text-heading">{{ t('menu.addOnsTitle') }}</p>
          <div class="space-y-2">
            <label
              v-for="a in item.addOns"
              :key="a.id"
              class="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm transition"
              :class="addOns.includes(a.id) ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10' : 'border-themed'"
            >
              <span class="flex items-center gap-2 text-body">
                <input type="checkbox" :checked="addOns.includes(a.id)" class="h-4 w-4 rounded accent-brand-500" @change="toggleAddOn(a.id)" />
                {{ t(`menu.addons.${a.id}`) }}
              </span>
              <span class="text-xs font-medium text-muted">+ {{ formatCurrency(a.price, locale) }}</span>
            </label>
          </div>
        </div>

        <div class="mt-6">
          <label for="note" class="mb-1.5 block text-sm font-semibold text-heading">{{ t('menu.note') }}</label>
          <textarea
            id="note"
            v-model="note"
            :rows="2"
            :placeholder="t('menu.notePlaceholder')"
            class="focus-ring w-full rounded-lg border border-themed bg-transparent px-3 py-2 text-sm text-body placeholder:text-muted"
          />
        </div>

        <div class="mt-6 flex items-center gap-3">
          <QuantityStepper :value="qty" :min="1" :max="20" @update:value="qty = $event" />
          <button
            type="button"
            :disabled="blocked"
            class="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-50"
            @click="handleAdd"
          >
            <IconBase name="cart" :size="18" />
            {{ blocked ? t('menu.soldOut') : t('menu.addForPrice', { price: formatCurrency(unitPrice * qty, locale) }) }}
          </button>
        </div>
      </div>
    </div>

    <section v-if="related.length > 0" class="mt-14">
      <h2 class="mb-5 text-lg font-bold text-heading">{{ t('menu.related') }}</h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <MenuItemCard v-for="r in related" :key="r.id" :item="r" @configure="configure" />
      </div>
    </section>

    <ItemModal :item="configItem" :open="modalOpen" @close="modalOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { useCartStore, computeUnitPrice } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { getItem } from '@/data/menu'
import { formatCurrency } from '@/lib/format'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import QuantityStepper from '@/components/ui/QuantityStepper.vue'
import MenuItemCard from '@/components/foodtruck/MenuItemCard.vue'
import ItemModal from '@/components/foodtruck/ItemModal.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'
import type { MenuItem } from '@/data/types'

const { t, locale } = useI18n()
const route = useRoute()
const shop = useShopStore()
const cart = useCartStore()
const ui = useUiStore()

const item = computed<MenuItem | undefined>(() => {
  const slug = route.params.slug as string
  return shop.items.find((i) => i.slug === slug) ?? (slug ? getItem(slug) : undefined)
})

usePageTitle(computed(() => (item.value ? t(`menu.items.${item.value.slug}.name`) : t('menu.title'))))

const addOns = ref<string[]>([])
const note = ref('')
const qty = ref(1)
const configItem = ref<MenuItem | null>(null)
const modalOpen = ref(false)

watch(
  item,
  () => {
    addOns.value = []
    note.value = ''
    qty.value = 1
  },
  { immediate: true }
)

const related = computed(() =>
  item.value ? shop.items.filter((i) => i.category === item.value!.category && i.id !== item.value!.id).slice(0, 3) : []
)
const unitPrice = computed(() => (item.value ? computeUnitPrice(item.value, addOns.value) : 0))
const blocked = computed(() => !item.value || !item.value.available || item.value.soldOut)

function toggleAddOn(id: string) {
  addOns.value = addOns.value.includes(id) ? addOns.value.filter((x) => x !== id) : [...addOns.value, id]
}

function handleAdd() {
  if (!item.value) return
  cart.addConfigured({ item: item.value, addOns: addOns.value, note: note.value.trim(), qty: qty.value })
  ui.notifySuccess(t('menu.added', { name: t(`menu.items.${item.value.slug}.name`) }))
  ui.openCartDrawer()
}

function configure(it: MenuItem) {
  configItem.value = it
  modalOpen.value = true
}
</script>
