<script setup lang="ts">
import type { Priority } from '~/types/todo'
import { useTodoStore } from '~/stores/todos'

const todoStore = useTodoStore()

const title = ref('')
const memo = ref('')
const priority = ref<Priority>('medium')
const categoryId = ref<string | null>(null)
const dueDate = ref<string | null>(null)
const showDetails = ref(false)

const priorityOptions = [
  { title: '高', value: 'high' },
  { title: '中', value: 'medium' },
  { title: '低', value: 'low' },
]

const categoryOptions = computed(() => [
  { title: 'カテゴリなし', value: null },
  ...todoStore.categories.map((c) => ({ title: c.name, value: c.id })),
])

const titleField = ref<HTMLInputElement | null>(null)

function submit() {
  if (!title.value.trim()) return

  todoStore.addTodo({
    title: title.value,
    memo: memo.value,
    priority: priority.value,
    categoryId: categoryId.value,
    dueDate: dueDate.value,
  })

  title.value = ''
  memo.value = ''
  priority.value = 'medium'
  categoryId.value = null
  dueDate.value = null
  showDetails.value = false
  nextTick(() => titleField.value?.focus())
}
</script>

<template>
  <VCard variant="flat" border class="pa-4 mb-4">
    <form @submit.prevent="submit">
      <div class="d-flex" style="gap: 8px">
        <VTextField
          ref="titleField"
          v-model="title"
          placeholder="新しいタスクを入力..."
          hide-details
          autofocus
          @keyup.enter="submit"
        />
        <VBtn
          icon="mdi-tune-variant"
          variant="tonal"
          :color="showDetails ? 'primary' : undefined"
          aria-label="詳細オプション"
          @click="showDetails = !showDetails"
        />
        <VBtn
          color="primary"
          icon="mdi-plus"
          type="submit"
          :disabled="!title.trim()"
          aria-label="タスクを追加"
        />
      </div>

      <VExpandTransition>
        <div v-if="showDetails" class="pt-4">
          <VTextarea
            v-model="memo"
            label="メモ"
            rows="2"
            auto-grow
            hide-details
            class="mb-4"
          />
          <div class="d-flex flex-wrap" style="gap: 12px">
            <VSelect
              v-model="priority"
              :items="priorityOptions"
              label="優先度"
              hide-details
              style="min-width: 140px; flex: 1"
            />
            <VSelect
              v-model="categoryId"
              :items="categoryOptions"
              label="カテゴリ"
              hide-details
              style="min-width: 160px; flex: 1"
            />
            <VTextField
              v-model="dueDate"
              type="date"
              label="期限"
              hide-details
              style="min-width: 160px; flex: 1"
            />
          </div>
        </div>
      </VExpandTransition>
    </form>
  </VCard>
</template>
