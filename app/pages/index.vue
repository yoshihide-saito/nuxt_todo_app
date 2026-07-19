<script setup lang="ts">
const editingId = ref<string | null>(null)
</script>

<template>
  <div>
    <VContainer style="max-width: 900px" class="py-6">
      <TodoForm />
      <TodoToolbar />
      <TodoList @edit="(id) => (editingId = id)" />
    </VContainer>
    <EditTodoDialog v-model:todo-id="editingId" />
  </div>
</template>
