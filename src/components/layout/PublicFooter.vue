<template>
  <footer class="border-t border-themed surface-card">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-4">
        <div class="max-w-sm">
          <RouterLink to="/" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              <IconBase name="truck" :size="18" />
            </span>
            <span class="text-lg font-bold text-heading">{{ t('brand') }}</span>
          </RouterLink>
          <p class="mt-4 text-sm text-muted">{{ t('footer.tagline') }}</p>
          <div class="mt-4 flex items-center gap-3">
            <a
              v-for="icon in ['instagram', 'facebook', 'globe']"
              :key="icon"
              href="#"
              :aria-label="icon"
              class="flex h-9 w-9 items-center justify-center rounded-full border border-themed text-muted transition hover:text-brand-500"
            >
              <IconBase :name="icon" :size="16" />
            </a>
          </div>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-heading">{{ t('footer.menu') }}</h4>
          <ul class="mt-3 space-y-2 text-sm">
            <li><RouterLink to="/cardapio" class="text-muted transition hover:text-brand-600">{{ t('nav.menu') }}</RouterLink></li>
            <li><RouterLink to="/onde-estamos" class="text-muted transition hover:text-brand-600">{{ t('nav.location') }}</RouterLink></li>
            <li><RouterLink to="/carrinho" class="text-muted transition hover:text-brand-600">{{ t('nav.cart') }}</RouterLink></li>
            <li><RouterLink to="/sobre" class="text-muted transition hover:text-brand-600">{{ t('nav.about') }}</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-heading">{{ t('footer.findUs') }}</h4>
          <ul class="mt-3 space-y-2 text-sm text-muted">
            <li class="flex items-center gap-2"><IconBase name="map-pin" :size="15" /> {{ t('footer.findUsLine') }}</li>
            <li class="flex items-center gap-2"><IconBase name="clock" :size="15" /> {{ t('footer.hoursLine') }}</li>
            <li class="flex items-center gap-1.5 text-success-600">
              <span class="h-2 w-2 rounded-full bg-success-500" /> {{ t('footer.openNow') }}
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-heading">{{ t('footer.contact') }}</h4>
          <ul class="mt-3 space-y-2 text-sm text-muted">
            <li class="flex items-center gap-2"><IconBase name="phone" :size="15" /> (11) 99876-5432</li>
            <li class="flex items-center gap-2"><IconBase name="mail" :size="15" /> contato@smashandroll.com</li>
            <li class="flex items-center gap-2"><IconBase name="instagram" :size="15" /> @smashandroll</li>
          </ul>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">
        <p class="text-xs text-muted">© {{ year }} {{ t('brand') }}. {{ t('footer.rights') }}</p>
        <p class="text-xs text-muted">{{ t('footer.madeWith') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>
