<script setup lang="ts">
import type { Todo } from '~/types/todo'
import { useTodoStore } from '~/stores/todos'

const props = defineProps<{ todo: Todo }>()
const emit = defineEmits<{ edit: [id: string] }>()

const todoStore = useTodoStore()

const category = computed(() => todoStore.categoryById(props.todo.categoryId))

const priorityMeta: Record<Todo['priority'], { label: string; color: string }> = {
  high: { label: '高', color: 'error' },
  medium: { label: '中', color: 'warning' },
  low: { label: '低', color: 'info' },
}

const isOverdue = computed(() => {
  if (!props.todo.dueDate || props.todo.completed) return false
  const today = new Date().toISOString().slice(0, 10)
  return props.todo.dueDate < today
})

const formattedDueDate = computed(() => {
  if (!props.todo.dueDate) return null
  const [, m, d] = props.todo.dueDate.split('-')
  return `${m}/${d}`
})
</script>

<template>
  <VCard variant="flat" border class="pa-3 mb-2" :class="{ 'opacity-60': todo.completed }">
    <div class="d-flex align-start" style="gap: 12px">
      <VCheckboxBtn
        :model-value="todo.completed"
        color="primary"
        density="comfortable"
        @update:model-value="todoStore.toggleTodo(todo.id)"
      />

      <div class="flex-grow-1" style="min-width: 0">
        <div class="text-body-1" :class="{ 'text-decoration-line-through text-medium-emphasis': todo.completed }">
          {{ todo.title }}
        </div>
        <div v-if="todo.memo" class="text-caption text-medium-emphasis mt-1" style="white-space: pre-wrap">
          {{ todo.memo }}
        </div>

        <div class="d-flex flex-wrap align-center mt-2" style="gap: 6px">
          <VChip :color="priorityMeta[todo.priority].color" size="x-small" variant="tonal">
            {{ priorityMeta[todo.priority].label }}
          </VChip>
          <VChip v-if="category" :color="category.color" size="x-small" variant="tonal">
            {{ category.name }}
          </VChip>
          <VChip
            v-if="formattedDueDate"
            :color="isOverdue ? 'error' : undefined"
            size="x-small"
            variant="tonal"
            prepend-icon="mdi-calendar"
          >
            {{ formattedDueDate }}
          </VChip>
        </div>
      </div>

      <div class="d-flex" style="gap: 4px">
        <VBtn icon="mdi-pencil" variant="text" size="small" aria-label="編集" @click="emit('edit', todo.id)" />
        <VBtn
          icon="mdi-delete-outline"
          variant="text"
          size="small"
          color="error"
          aria-label="削除"
          @click="todoStore.removeTodo(todo.id)"
        />
      </div>
    </div>
  </VCard>
</template>
