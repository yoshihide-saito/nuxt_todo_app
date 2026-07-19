<script setup lang="ts">
import type { Priority } from '~/types/todo'
import { useTodoStore } from '~/stores/todos'

const props = defineProps<{ todoId: string | null }>()
const emit = defineEmits<{ 'update:todoId': [id: string | null] }>()

const todoStore = useTodoStore()

const title = ref('')
const memo = ref('')
const priority = ref<Priority>('medium')
const categoryId = ref<string | null>(null)
const dueDate = ref<string | null>(null)

const priorityOptions = [
  { title: '高', value: 'high' },
  { title: '中', value: 'medium' },
  { title: '低', value: 'low' },
]

const categoryOptions = computed(() => [
  { title: 'カテゴリなし', value: null },
  ...todoStore.categories.map((c) => ({ title: c.name, value: c.id })),
])

const isOpen = computed({
  get: () => props.todoId !== null,
  set: (v: boolean) => {
    if (!v) emit('update:todoId', null)
  },
})

watch(
  () => props.todoId,
  (id) => {
    if (!id) return
    const todo = todoStore.todos.find((t) => t.id === id)
    if (!todo) return
    title.value = todo.title
    memo.value = todo.memo
    priority.value = todo.priority
    categoryId.value = todo.categoryId
    dueDate.value = todo.dueDate
  },
  { immediate: true }
)

function save() {
  if (!props.todoId || !title.value.trim()) return
  todoStore.updateTodo(props.todoId, {
    title: title.value,
    memo: memo.value,
    priority: priority.value,
    categoryId: categoryId.value,
    dueDate: dueDate.value,
  })
  emit('update:todoId', null)
}
</script>

<template>
  <VDialog v-model="isOpen" max-width="480">
    <VCard v-if="todoId" class="pa-2">
      <VCardTitle class="text-h6">タスクを編集</VCardTitle>
      <VCardText>
        <VTextField v-model="title" label="タイトル" class="mb-2" autofocus />
        <VTextarea v-model="memo" label="メモ" rows="2" auto-grow class="mb-2" />
        <div class="d-flex flex-wrap" style="gap: 12px">
          <VSelect
            v-model="priority"
            :items="priorityOptions"
            label="優先度"
            style="min-width: 140px; flex: 1"
          />
          <VSelect
            v-model="categoryId"
            :items="categoryOptions"
            label="カテゴリ"
            style="min-width: 160px; flex: 1"
          />
        </div>
        <VTextField v-model="dueDate" type="date" label="期限" />
      </VCardText>
      <VCardActions>
        <VSpacer />
        <VBtn variant="text" @click="isOpen = false">キャンセル</VBtn>
        <VBtn color="primary" variant="flat" :disabled="!title.trim()" @click="save">保存</VBtn>
      </VCardActions>
    </VCard>
  </VDialog>
</template>
