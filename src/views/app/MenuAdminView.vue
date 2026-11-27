<template>
  <div>
    <PageHeader :title="t('manage.title')" :subtitle="t('manage.subtitle')">
      <template #action>
        <button
          type="button"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
          @click="openCreate"
        >
          <IconBase name="plus" :size="16" /> {{ t('manage.new') }}
        </button>
      </template>
    </PageHeader>

    <DataTable :columns="columns" :data="shop.items" :page-size="8" />

    <ModalBase
      :open="modalOpen"
      :title="editing ? t('manage.editTitle') : t('manage.newTitle')"
      @close="modalOpen = false"
    >
      <form class="space-y-4" @submit.prevent="onSubmit">
        <FormField name="name" :label="t('manage.columns.name')" :placeholder="t('manage.namePlaceholder')" />
        <div class="grid grid-cols-2 gap-4">
          <FormField name="category" as="select" :label="t('manage.columns.category')">
            <option v-for="c in CATEGORIES" :key="c.id" :value="c.id">{{ t(`categories.${c.id}`) }}</option>
          </FormField>
          <FormField name="price" :label="t('manage.columns.price')" type="number" />
        </div>
        <div class="flex items-center justify-between rounded-lg border border-themed px-3 py-2.5">
          <span class="text-sm text-body">{{ t('manage.availableToggle') }}</span>
          <SwitchToggle :checked="available" @update:checked="available = $event" />
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="modalOpen = false"
          >
            {{ t('common.cancel') }}
          </button>
          <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
            {{ editing ? t('common.save') : t('manage.create') }}
          </button>
        </div>
      </form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h, watch } from 'vue'
import { createColumnHelper } from '@tanstack/vue-table'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { useUiStore } from '@/stores/ui'
import { CATEGORIES } from '@/data/categories'
import { formatCurrency } from '@/lib/format'
import type { CategoryId, MenuItem } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import FormField from '@/components/ui/FormField.vue'

const { t, locale } = useI18n()
usePageTitle(computed(() => t('manage.title')))
const shop = useShopStore()
const ui = useUiStore()

const modalOpen = ref(false)
const editing = ref<MenuItem | null>(null)
const available = ref(true)

const col = createColumnHelper<MenuItem>()

const columns = computed(() => [
  col.accessor('slug', {
    header: () => t('manage.columns.name'),
    cell: (info) => {
      const item = info.row.original
      return h('div', { class: 'flex items-center gap-3' }, [
        h('img', { src: item.image, alt: '', class: 'h-10 w-10 rounded-lg object-cover' }),
        h('span', { class: 'font-medium text-heading' }, t(`menu.items.${item.slug}.name`)),
      ])
    },
  }),
  col.accessor('category', {
    header: () => t('manage.columns.category'),
    cell: (info) => h('span', { class: 'text-muted' }, t(`categories.${info.getValue()}`)),
  }),
  col.accessor('price', {
    header: () => t('manage.columns.price'),
    cell: (info) => h('span', { class: 'font-medium text-heading' }, formatCurrency(info.getValue(), locale.value)),
  }),
  col.accessor('available', {
    header: () => t('manage.columns.status'),
    cell: (info) => {
      const item = info.row.original
      if (item.soldOut) return h(Badge, { color: 'warning', dot: true }, { default: () => t('manage.soldOut') })
      return h(
        Badge,
        { color: item.available ? 'success' : 'gray', dot: true },
        { default: () => (item.available ? t('manage.available') : t('manage.unavailable')) }
      )
    },
  }),
  col.display({
    id: 'actions',
    header: () => t('manage.columns.actions'),
    cell: (info) => {
      const item = info.row.original
      return h('div', { class: 'flex items-center gap-1' }, [
        h(SwitchToggle, {
          size: 'sm',
          checked: item.available,
          'onUpdate:checked': () => shop.toggleAvailable(item.id),
        }),
        h(
          'button',
          {
            type: 'button',
            title: t('manage.toggleSoldOut'),
            class: `ml-1 flex h-8 w-8 items-center justify-center rounded-lg ${
              item.soldOut ? 'text-warning-600' : 'text-muted hover:bg-gray-100 dark:hover:bg-gray-800'
            }`,
            onClick: () => {
              shop.toggleSoldOut(item.id)
              ui.notifySuccess(item.soldOut ? t('manage.backInStock') : t('manage.markedSoldOut'))
            },
          },
          [h(IconBase, { name: 'flame', size: 16 })]
        ),
        h(
          'button',
          {
            type: 'button',
            class:
              'flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
            'aria-label': t('common.edit'),
            onClick: () => openEdit(item),
          },
          [h(IconBase, { name: 'edit', size: 16 })]
        ),
        h(
          'button',
          {
            type: 'button',
            class:
              'flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-error-50 hover:text-error-500 dark:hover:bg-error-500/10',
            'aria-label': t('common.delete'),
            onClick: () => {
              shop.removeItem(item.id)
              ui.notifySuccess(t('manage.removed'))
            },
          },
          [h(IconBase, { name: 'trash', size: 16 })]
        ),
      ])
    },
  }),
])

const schema = computed(() =>
  yup.object({
    name: yup.string().required(t('manage.errors.name')),
    price: yup.number().min(0, t('manage.errors.price')).required(t('manage.errors.price')),
  })
)

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: { name: '', category: 'burgers' as CategoryId, price: 0 },
})

function openCreate() {
  editing.value = null
  available.value = true
  resetForm({ values: { name: '', category: 'burgers', price: 0 } })
  modalOpen.value = true
}

function openEdit(item: MenuItem) {
  editing.value = item
  available.value = item.available
  resetForm({ values: { name: t(`menu.items.${item.slug}.name`), category: item.category, price: item.price } })
  modalOpen.value = true
}

const onSubmit = handleSubmit((values) => {
  if (editing.value) {
    shop.updateItem(editing.value.id, {
      category: values.category as CategoryId,
      price: Number(values.price),
      available: available.value,
    })
    ui.notifySuccess(t('manage.updated'))
  } else {
    shop.addItem({
      slug: String(values.name).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      category: values.category as CategoryId,
      price: Number(values.price),
      tags: [],
      available: available.value,
    })
    ui.notifySuccess(t('manage.created'))
  }
  modalOpen.value = false
})

watch(modalOpen, (open) => {
  if (!open) editing.value = null
})
</script>
