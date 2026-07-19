import { defineStore } from 'pinia'
import type { Category, Priority, SortKey, Todo, TodoFilter } from '~/types/todo'

const PRIORITY_WEIGHT: Record<Priority, number> = { high: 3, medium: 2, low: 1 }

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work', name: '仕事', color: '#4F46E5' },
  { id: 'private', name: 'プライベート', color: '#EC4899' },
  { id: 'study', name: '学習', color: '#22C55E' },
]

function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export interface NewTodoInput {
  title: string
  memo?: string
  priority?: Priority
  categoryId?: string | null
  dueDate?: string | null
}

export interface UpdateTodoInput {
  title?: string
  memo?: string
  priority?: Priority
  categoryId?: string | null
  dueDate?: string | null
}

export const useTodoStore = defineStore('todos', {
  state: () => ({
    todos: [] as Todo[],
    categories: DEFAULT_CATEGORIES as Category[],
    filter: 'all' as TodoFilter,
    sortKey: 'createdAt' as SortKey,
    searchQuery: '',
    activeCategoryId: null as string | null,
  }),

  getters: {
    filteredTodos(state): Todo[] {
      let result = state.todos

      if (state.filter === 'active') {
        result = result.filter((t) => !t.completed)
      } else if (state.filter === 'completed') {
        result = result.filter((t) => t.completed)
      }

      if (state.activeCategoryId) {
        result = result.filter((t) => t.categoryId === state.activeCategoryId)
      }

      const query = state.searchQuery.trim().toLowerCase()
      if (query) {
        result = result.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.memo.toLowerCase().includes(query)
        )
      }

      const sorted = [...result]
      if (state.sortKey === 'priority') {
        sorted.sort((a, b) => PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority])
      } else if (state.sortKey === 'dueDate') {
        sorted.sort((a, b) => {
          if (!a.dueDate && !b.dueDate) return 0
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return a.dueDate.localeCompare(b.dueDate)
        })
      } else {
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      }

      return sorted
    },

    totalCount: (state) => state.todos.length,
    activeCount: (state) => state.todos.filter((t) => !t.completed).length,
    completedCount: (state) => state.todos.filter((t) => t.completed).length,

    overdueCount: (state) => {
      const today = new Date().toISOString().slice(0, 10)
      return state.todos.filter((t) => !t.completed && t.dueDate && t.dueDate < today).length
    },

    categoryById: (state) => {
      return (id: string | null) => state.categories.find((c) => c.id === id) ?? null
    },
  },

  actions: {
    addTodo(input: NewTodoInput) {
      const title = input.title.trim()
      if (!title) return

      const now = new Date().toISOString()
      const todo: Todo = {
        id: createId(),
        title,
        memo: input.memo?.trim() ?? '',
        completed: false,
        priority: input.priority ?? 'medium',
        categoryId: input.categoryId ?? null,
        dueDate: input.dueDate ?? null,
        createdAt: now,
        updatedAt: now,
      }
      this.todos.unshift(todo)
    },

    updateTodo(id: string, changes: UpdateTodoInput) {
      const todo = this.todos.find((t) => t.id === id)
      if (!todo) return

      if (changes.title !== undefined) todo.title = changes.title.trim()
      if (changes.memo !== undefined) todo.memo = changes.memo.trim()
      if (changes.priority !== undefined) todo.priority = changes.priority
      if (changes.categoryId !== undefined) todo.categoryId = changes.categoryId
      if (changes.dueDate !== undefined) todo.dueDate = changes.dueDate
      todo.updatedAt = new Date().toISOString()
    },

    toggleTodo(id: string) {
      const todo = this.todos.find((t) => t.id === id)
      if (!todo) return
      todo.completed = !todo.completed
      todo.updatedAt = new Date().toISOString()
    },

    removeTodo(id: string) {
      this.todos = this.todos.filter((t) => t.id !== id)
    },

    clearCompleted() {
      this.todos = this.todos.filter((t) => !t.completed)
    },

    addCategory(name: string, color: string) {
      const trimmed = name.trim()
      if (!trimmed) return
      this.categories.push({ id: createId(), name: trimmed, color })
    },

    removeCategory(id: string) {
      this.categories = this.categories.filter((c) => c.id !== id)
      this.todos.forEach((t) => {
        if (t.categoryId === id) t.categoryId = null
      })
      if (this.activeCategoryId === id) this.activeCategoryId = null
    },

    setFilter(filter: TodoFilter) {
      this.filter = filter
    },

    setSortKey(key: SortKey) {
      this.sortKey = key
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
    },

    setActiveCategory(id: string | null) {
      this.activeCategoryId = id
    },
  },
})
