<template>
  <div class="flex flex-col gap-3 lg:flex-row lg:items-center">
    <div class="relative flex-1">
      <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
        <IconBase name="search" :size="18" />
      </span>
      <input
        type="search"
        :value="query"
        :placeholder="searchPlaceholder ?? t('common.search')"
        class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body placeholder:text-muted outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
        @input="emit('update:query', ($event.target as HTMLInputElement).value)"
      />
    </div>
    <div v-for="(seg, si) in segments" :key="si" class="flex gap-1 rounded-lg border border-themed p-1">
      <button
        v-for="opt in seg.options"
        :key="opt.value"
        type="button"
        class="rounded-md px-3 py-1.5 text-sm font-medium transition"
        :class="seg.active === opt.value ? 'bg-brand-500 text-white' : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
        @click="seg.onChange(opt.value)"
      >
        {{ opt.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

export interface FilterOption {
  value: string
  label: string
}

defineProps<{
  query: string
  searchPlaceholder?: string
  segments?: { value: string; active: string; onChange: (v: string) => void; options: FilterOption[] }[]
}>()

const emit = defineEmits<{ 'update:query': [value: string] }>()

const { t } = useI18n()
</script>
