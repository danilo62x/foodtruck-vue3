<template>
  <div>
    <PageHeader :title="t('locationAdmin.title')" :subtitle="t('locationAdmin.subtitle')" />

    <div class="overflow-hidden rounded-2xl border border-themed surface-card">
      <table class="w-full text-left text-sm">
        <thead>
          <tr class="border-b border-themed text-muted">
            <th class="px-5 py-3 font-medium">{{ t('locationAdmin.columns.day') }}</th>
            <th class="px-5 py-3 font-medium">{{ t('locationAdmin.columns.place') }}</th>
            <th class="px-5 py-3 font-medium">{{ t('locationAdmin.columns.area') }}</th>
            <th class="px-5 py-3 font-medium">{{ t('locationAdmin.columns.hours') }}</th>
            <th class="px-5 py-3 text-right font-medium">{{ t('manage.columns.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="stop in shop.stops" :key="stop.id" class="border-b border-themed last:border-0">
            <td class="px-5 py-3">
              <span class="flex items-center gap-2 font-medium text-heading">
                {{ t(`days.${stop.day}`) }}
                <span
                  v-if="stop.id === today.id"
                  class="rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-semibold uppercase text-white"
                >
                  {{ t('location.today') }}
                </span>
              </span>
            </td>
            <td class="px-5 py-3 text-heading">{{ stop.place }}</td>
            <td class="px-5 py-3 text-muted">{{ stop.area }}</td>
            <td class="px-5 py-3 text-muted">{{ stop.from }} – {{ stop.to }}</td>
            <td class="px-5 py-3 text-right">
              <button
                type="button"
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800"
                :aria-label="t('common.edit')"
                @click="openEdit(stop)"
              >
                <IconBase name="edit" :size="16" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <ModalBase
      :open="editing !== null"
      :title="editing ? t('locationAdmin.editTitle', { day: t(`days.${editing.day}`) }) : ''"
      @close="editing = null"
    >
      <VeeForm v-if="editing" :initial-values="initialValues" class="space-y-4" @submit="onSubmit">
        <FormField name="place" :label="t('locationAdmin.columns.place')" />
        <FormField name="area" :label="t('locationAdmin.columns.area')" />
        <div class="grid grid-cols-2 gap-4">
          <FormField name="from" :label="t('locationAdmin.from')" />
          <FormField name="to" :label="t('locationAdmin.to')" />
        </div>
        <FormField name="mapLabel" :label="t('locationAdmin.mapLabel')" />
        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="editing = null"
          >
            {{ t('common.cancel') }}
          </button>
          <button type="submit" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('common.save') }}
          </button>
        </div>
      </VeeForm>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Form as VeeForm } from 'vee-validate'
import { usePageTitle } from '@/composables/usePageTitle'
import { useShopStore } from '@/stores/shop'
import { useUiStore } from '@/stores/ui'
import { todayLocation } from '@/data/query'
import type { TruckStop } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'
import FormField from '@/components/ui/FormField.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('locationAdmin.title')))
const shop = useShopStore()
const ui = useUiStore()
const today = computed(() => todayLocation(shop.stops))

const editing = ref<TruckStop | null>(null)

const initialValues = computed(() =>
  editing.value
    ? {
        place: editing.value.place,
        area: editing.value.area,
        from: editing.value.from,
        to: editing.value.to,
        mapLabel: editing.value.mapLabel,
      }
    : {}
)

function openEdit(stop: TruckStop) {
  editing.value = stop
}

function onSubmit(values: Record<string, unknown>) {
  if (!editing.value) return
  shop.updateStop(editing.value.id, values as Partial<TruckStop>)
  ui.notifySuccess(t('locationAdmin.saved'))
  editing.value = null
}
</script>
