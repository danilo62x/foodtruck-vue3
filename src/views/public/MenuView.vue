<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6">
      <h1 class="text-title-sm font-bold text-heading">{{ t('menu.title') }}</h1>
      <p class="mt-1 text-sm text-muted">{{ t('menu.subtitle') }}</p>
    </div>

    <div class="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
      <div class="relative flex-1">
        <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
          <IconBase name="search" :size="18" />
        </span>
        <input
          v-model="query"
          type="search"
          :placeholder="t('menu.searchPlaceholder')"
          class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body placeholder:text-muted outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
        />
      </div>
      <button
        type="button"
        class="flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition"
        :class="vegOnly ? 'border-success-500 bg-success-50 text-success-700 dark:bg-success-500/15' : 'border-themed text-body'"
        @click="vegOnly = !vegOnly"
      >
        <IconBase name="leaf" :size="16" /> {{ t('tags.veg') }}
      </button>
    </div>

    <CategoryTabs :value="category" @change="changeCategory" />

    <div class="mt-6">
      <EmptyState v-if="filtered.length === 0" icon="search" :title="t('menu.noResults')" :description="t('menu.noResultsDesc')" />
      <div v-else class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <MenuItemCard v-for="item in filtered" :key="item.id" :item="item" @configure="configure" />
      </div>
    </div>

    <ItemModal :item="configItem" :open="modalOpen" @close="modalOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { filterMenu } from '@/data/query'
import type { CategoryId, MenuItem } from '@/data/types'
import CategoryTabs from '@/components/foodtruck/CategoryTabs.vue'
import MenuItemCard from '@/components/foodtruck/MenuItemCard.vue'
import ItemModal from '@/components/foodtruck/ItemModal.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('nav.menu')))
const route = useRoute()
const router = useRouter()
const shop = useShopStore()

const category = ref<CategoryId | 'all'>((route.query.cat as CategoryId) || 'all')
const query = ref('')
const vegOnly = ref(false)

const configItem = ref<MenuItem | null>(null)
const modalOpen = ref(false)

const names = computed(() => {
  void locale.value
  const m: Record<string, string> = {}
  for (const it of shop.items) m[it.slug] = t(`menu.items.${it.slug}.name`)
  return m
})

const filtered = computed(() =>
  filterMenu(shop.items, { category: category.value, query: query.value, veg: vegOnly.value }, names.value)
)

function configure(item: MenuItem) {
  configItem.value = item
  modalOpen.value = true
}

function changeCategory(c: CategoryId | 'all') {
  category.value = c
  const q = { ...route.query }
  if (c === 'all') delete q.cat
  else q.cat = c
  router.replace({ query: q })
}
</script>
