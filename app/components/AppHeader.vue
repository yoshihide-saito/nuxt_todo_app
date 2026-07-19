<script setup lang="ts">
import { useTodoStore } from '~/stores/todos'
import { useUiStore } from '~/stores/ui'

const todoStore = useTodoStore()
const ui = useUiStore()
</script>

<template>
  <VAppBar flat border color="surface">
    <VContainer class="d-flex align-center py-0" style="max-width: 900px">
      <VIcon icon="mdi-check-decagram" color="primary" size="28" class="mr-2" />
      <span class="text-h6 font-weight-bold">TaskFlow</span>

      <VSpacer />

      <div class="d-none d-sm-flex align-center mr-4" style="gap: 8px">
        <VChip size="small" variant="tonal" color="primary">
          未完了 {{ todoStore.activeCount }}
        </VChip>
        <VChip size="small" variant="tonal" color="success">
          完了 {{ todoStore.completedCount }}
        </VChip>
        <VChip v-if="todoStore.overdueCount > 0" size="small" variant="tonal" color="error">
          期限切れ {{ todoStore.overdueCount }}
        </VChip>
      </div>

      <VBtn
        :icon="ui.darkMode ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        variant="text"
        :aria-label="ui.darkMode ? 'ライトモードに切替' : 'ダークモードに切替'"
        @click="ui.toggleDarkMode()"
      />
    </VContainer>
  </VAppBar>
</template>
