<script setup lang="ts">
import { useTheme } from 'vuetify'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const theme = useTheme()

watch(
  () => ui.darkMode,
  (isDark) => {
    theme.change(isDark ? 'dark' : 'light')
  },
  { immediate: true }
)
</script>

<template>
  <VApp>
    <NuxtRouteAnnouncer />
    <AppHeader />
    <VMain>
      <NuxtPage />
    </VMain>
  </VApp>
</template>
