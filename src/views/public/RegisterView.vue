<template>
  <div class="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 py-10 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
      <div class="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-warning-100/60 blur-3xl dark:bg-brand-700/10" />
    </div>

    <div class="w-full max-w-md">
      <div class="mb-6 flex flex-col items-center">
        <RouterLink to="/" class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
          <IconBase name="truck" :size="26" />
        </RouterLink>
        <h1 class="mt-5 text-title-sm font-bold text-heading">{{ t('auth.registerTitle') }}</h1>
        <p class="mt-2 text-center text-sm text-muted">{{ t('auth.registerSubtitle') }}</p>
      </div>

      <div class="surface-card rounded-2xl border p-6 shadow-theme-md md:p-8">
        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="name">{{ t('auth.name') }}</label>
              <input id="name" v-model="name" class="focus-ring h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body dark:bg-gray-900" />
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-heading" for="truck">{{ t('auth.truckName') }}</label>
              <input id="truck" v-model="truck" class="focus-ring h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body dark:bg-gray-900" />
            </div>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-heading" for="email">{{ t('auth.email') }}</label>
            <input id="email" v-model="email" type="email" required placeholder="seu@email.com" class="focus-ring h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body dark:bg-gray-900" />
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-heading" for="password">{{ t('auth.password') }}</label>
            <input id="password" v-model="password" type="password" required placeholder="••••••••" class="focus-ring h-11 w-full rounded-lg border border-themed bg-gray-50 px-3 text-sm text-body dark:bg-gray-900" />
          </div>
          <button
            type="submit"
            :disabled="loading"
            class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 focus-ring disabled:opacity-60"
          >
            {{ loading ? t('auth.loggingIn') : t('auth.registerCta') }}
          </button>
        </form>

        <p class="mt-5 text-center text-sm text-muted">
          {{ t('auth.haveAccount') }}
          <RouterLink to="/login" class="font-medium text-brand-600 hover:text-brand-700">{{ t('auth.loginCta') }}</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('auth.registerTitle')))

const name = ref('')
const truck = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)

const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()

async function handleSubmit() {
  loading.value = true
  const ok = await auth.login(email.value, password.value)
  loading.value = false
  if (!ok) return
  auth.updateProfile({ name: name.value || undefined, truck: truck.value || undefined })
  ui.notifySuccess(t('auth.registerSuccess'))
  router.push('/app')
}
</script>
