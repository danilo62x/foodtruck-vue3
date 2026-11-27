<template>
  <div>
    <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
    <div class="surface-card rounded-2xl border p-6">
      <Tabs :value="tab" :tabs="tabs" @update:value="tab = $event">
        <!-- Profile -->
        <template #panel-0>
          <VeeForm
            :initial-values="{ name: auth.user?.name ?? '', email: auth.user?.email ?? '', role: auth.user?.role ?? '' }"
            class="max-w-xl space-y-4"
            @submit="onProfileSubmit"
          >
            <div class="flex items-center gap-4">
              <Avatar :name="auth.user?.name" size="lg" />
              <button type="button" class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                {{ t('settings.profile.changePhoto') }}
              </button>
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="name" :label="t('settings.profile.name')" />
              <FormField name="email" :label="t('settings.profile.email')" type="email" />
            </div>
            <FormField name="role" :label="t('settings.profile.role')" />
            <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('settings.profile.save') }}
            </button>
          </VeeForm>
        </template>

        <!-- Truck -->
        <template #panel-1>
          <VeeForm :initial-values="truckInitial" class="max-w-xl space-y-4" @submit="onTruckSubmit">
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="name" :label="t('settings.truck.name')" />
              <FormField name="phone" :label="t('settings.truck.phone')" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField name="instagram" :label="t('settings.truck.instagram')" />
              <FormField name="avgPrep" :label="t('settings.truck.avgPrep')" type="number" />
            </div>
            <FormField name="pixKey" :label="t('settings.truck.pixKey')" />
            <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              {{ t('common.save') }}
            </button>
          </VeeForm>
        </template>

        <!-- Notifications -->
        <template #panel-2>
          <div class="max-w-xl">
            <div
              v-for="row in notifRows"
              :key="row.key"
              class="flex items-center justify-between border-b border-themed py-4 last:border-0"
            >
              <div>
                <p class="text-sm font-medium text-heading">{{ t(`settings.notifications.${row.key}`) }}</p>
                <p class="text-xs text-muted">{{ t(`settings.notifications.${row.key}Desc`) }}</p>
              </div>
              <SwitchToggle :checked="notif[row.key]" @update:checked="notif[row.key] = $event" />
            </div>
            <button
              type="button"
              class="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
              @click="ui.notifySuccess(t('settings.notifications.saved'))"
            >
              {{ t('common.save') }}
            </button>
          </div>
        </template>
      </Tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Form as VeeForm } from 'vee-validate'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs from '@/components/ui/Tabs.vue'
import Avatar from '@/components/ui/Avatar.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import FormField from '@/components/ui/FormField.vue'

type NotifKey = 'newOrders' | 'ready' | 'daily' | 'marketing'

const { t } = useI18n()
usePageTitle(computed(() => t('settings.title')))
const auth = useAuthStore()
const ui = useUiStore()

const tab = ref(0)

const tabs = computed(() => [
  { label: t('settings.tabs.profile'), icon: 'user' },
  { label: t('settings.tabs.truck'), icon: 'truck' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

const notif = reactive<Record<NotifKey, boolean>>({ newOrders: true, ready: true, daily: false, marketing: false })
const notifRows: { key: NotifKey }[] = [{ key: 'newOrders' }, { key: 'ready' }, { key: 'daily' }, { key: 'marketing' }]

const truckInitial = {
  name: auth.user?.truck ?? 'Smash & Roll',
  phone: '(11) 99876-5432',
  instagram: '@smashandroll',
  avgPrep: 12,
  pixKey: 'contato@smashandroll.com',
}

function onProfileSubmit(values: Record<string, unknown>) {
  auth.updateProfile({ name: values.name as string, email: values.email as string, role: values.role as string })
  ui.notifySuccess(t('settings.profile.saved'))
}

function onTruckSubmit() {
  ui.notifySuccess(t('settings.truck.saved'))
}
</script>
