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
        <h1 class="mt-5 text-title-sm font-bold text-heading">{{ t('auth.loginTitle') }}</h1>
        <p class="mt-2 text-center text-sm text-muted">{{ t('auth.loginSubtitle') }}</p>
      </div>

      <div class="surface-card rounded-2xl border p-6 shadow-theme-md md:p-8">
        <form class="space-y-5" @submit.prevent="handleSubmit">
          <div>
            <label class="mb-2 block text-sm font-medium text-heading" for="email">{{ t('auth.email') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="mail" :size="18" />
              </span>
              <input
                id="email"
                v-model="email"
                type="email"
                required
                placeholder="seu@email.com"
                class="h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-heading" for="password">{{ t('auth.password') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="lock" :size="18" />
              </span>
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                placeholder="••••••••"
                class="h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-10 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                @click="showPassword = !showPassword"
              >
                <IconBase :name="showPassword ? 'eye-off' : 'eye'" :size="18" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span v-if="loading" class="flex items-center gap-2">
              <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              {{ t('auth.loggingIn') }}
            </span>
            <span v-else>{{ t('auth.loginCta') }}</span>
          </button>

          <p v-if="error" class="rounded-lg bg-error-50 px-4 py-2 text-center text-sm text-error-600 dark:bg-error-500/15 dark:text-error-500">
            {{ error }}
          </p>
        </form>

        <div class="mt-6 rounded-lg border border-dashed border-themed bg-gray-50/60 p-3 text-xs text-muted dark:bg-gray-900/40">
          <p class="font-medium text-body">{{ t('auth.demoTitle') }}</p>
          <p>{{ DEMO_CREDENTIALS.email }} / {{ DEMO_CREDENTIALS.password }}</p>
          <p class="mt-0.5">{{ t('auth.demoHint') }}</p>
        </div>

        <p class="mt-5 text-center text-sm text-muted">
          {{ t('auth.noAccount') }}
          <RouterLink to="/registro" class="font-medium text-brand-600 hover:text-brand-700">{{ t('auth.registerCta') }}</RouterLink>
        </p>
      </div>

      <p class="mt-6 text-center text-xs text-muted">
        <RouterLink to="/" class="hover:text-brand-500">← {{ t('brand') }}</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore, DEMO_CREDENTIALS } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(computed(() => t('auth.loginTitle')))

const email = ref(DEMO_CREDENTIALS.email)
const password = ref(DEMO_CREDENTIALS.password)
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')

const auth = useAuthStore()
const ui = useUiStore()
const route = useRoute()
const router = useRouter()

async function handleSubmit() {
  error.value = ''
  loading.value = true
  const ok = await auth.login(email.value, password.value)
  loading.value = false
  if (!ok) {
    error.value = t('auth.loginError')
    return
  }
  ui.notifySuccess(t('auth.loginSuccess'))
  router.push((route.query.redirect as string) || '/app')
}
</script>
