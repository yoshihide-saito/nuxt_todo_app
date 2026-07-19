<script setup lang="ts">
import type { TodoFilter, SortKey } from '~/types/todo'
import { useTodoStore } from '~/stores/todos'

const todoStore = useTodoStore()

const filterOptions: { label: string; value: TodoFilter }[] = [
  { label: 'すべて', value: 'all' },
  { label: '未完了', value: 'active' },
  { label: '完了済み', value: 'completed' },
]

const sortOptions: { title: string; value: SortKey }[] = [
  { title: '作成日順', value: 'createdAt' },
  { title: '期限順', value: 'dueDate' },
  { title: '優先度順', value: 'priority' },
]

const search = computed({
  get: () => todoStore.searchQuery,
  set: (v: string) => todoStore.setSearchQuery(v),
})
</script>

<template>
  <div class="mb-4">
    <div class="d-flex flex-wrap align-center" style="gap: 12px">
      <VBtnToggle
        :model-value="todoStore.filter"
        color="primary"
        variant="outlined"
        density="comfortable"
        mandatory
        divided
        @update:model-value="(v: TodoFilter) => todoStore.setFilter(v)"
      >
        <VBtn v-for="opt in filterOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </VBtn>
      </VBtnToggle>

      <VTextField
        v-model="search"
        placeholder="タスクを検索"
        prepend-inner-icon="mdi-magnify"
        hide-details
        density="comfortable"
        clearable
        style="min-width: 200px; max-width: 280px"
      />

      <VSelect
        :model-value="todoStore.sortKey"
        :items="sortOptions"
        label="並び替え"
        hide-details
        density="comfortable"
        style="min-width: 160px; max-width: 200px"
        @update:model-value="(v: SortKey) => todoStore.setSortKey(v)"
      />

      <VSpacer />

      <VBtn
        v-if="todoStore.completedCount > 0"
        variant="text"
        color="error"
        size="small"
        prepend-icon="mdi-delete-sweep"
        @click="todoStore.clearCompleted()"
      >
        完了済みを削除
      </VBtn>
    </div>

    <div class="d-flex flex-wrap align-center mt-3" style="gap: 8px">
      <VChip
        :variant="todoStore.activeCategoryId === null ? 'flat' : 'outlined'"
        :color="todoStore.activeCategoryId === null ? 'primary' : undefined"
        size="small"
        @click="todoStore.setActiveCategory(null)"
      >
        すべてのカテゴリ
      </VChip>
      <VChip
        v-for="cat in todoStore.categories"
        :key="cat.id"
        :variant="todoStore.activeCategoryId === cat.id ? 'flat' : 'outlined'"
        :color="cat.color"
        size="small"
        @click="todoStore.setActiveCategory(cat.id)"
      >
        {{ cat.name }}
      </VChip>
    </div>
  </div>
</template>
