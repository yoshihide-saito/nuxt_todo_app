<script setup lang="ts">
import { useTodoStore } from '~/stores/todos'

defineEmits<{ edit: [id: string] }>()

const todoStore = useTodoStore()
</script>

<template>
  <div>
    <TransitionGroup v-if="todoStore.filteredTodos.length > 0" name="list" tag="div">
      <TodoItem
        v-for="todo in todoStore.filteredTodos"
        :key="todo.id"
        :todo="todo"
        @edit="(id) => $emit('edit', id)"
      />
    </TransitionGroup>

    <VCard v-else variant="flat" border class="pa-8 text-center">
      <VIcon icon="mdi-clipboard-text-outline" size="48" class="mb-2 text-medium-emphasis" />
      <div class="text-body-1 text-medium-emphasis">
        {{ todoStore.totalCount === 0 ? 'タスクがありません。新しいタスクを追加しましょう。' : '条件に一致するタスクがありません。' }}
      </div>
    </VCard>
  </div>
</template>

<style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.25s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.list-leave-active {
  position: absolute;
  width: 100%;
}
</style>
