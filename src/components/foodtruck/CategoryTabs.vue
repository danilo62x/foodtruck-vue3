<template>
  <div class="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-selected="value === tab.id"
      class="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition"
      :class="
        value === tab.id
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-themed text-body hover:border-brand-300 hover:text-brand-600'
      "
      @click="emit('change', tab.id)"
    >
      <IconBase :name="tab.icon" :size="16" />
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { CATEGORIES } from '@/data/categories'
import type { CategoryId } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    value: CategoryId | 'all'
    showAll?: boolean
  }>(),
  { showAll: true }
)

const emit = defineEmits<{ change: [value: CategoryId | 'all'] }>()

const { t } = useI18n()

const tabs = computed<{ id: CategoryId | 'all'; icon: string; label: string }[]>(() => [
  ...(props.showAll ? [{ id: 'all' as const, icon: 'list', label: t('menu.allCategories') }] : []),
  ...CATEGORIES.map((c) => ({ id: c.id, icon: c.icon, label: t(`categories.${c.id}`) })),
])
</script>
