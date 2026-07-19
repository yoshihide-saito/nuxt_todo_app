export type Priority = 'low' | 'medium' | 'high'

export interface Category {
  id: string
  name: string
  color: string
}

export interface Todo {
  id: string
  title: string
  memo: string
  completed: boolean
  priority: Priority
  categoryId: string | null
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export type TodoFilter = 'all' | 'active' | 'completed'

export type SortKey = 'createdAt' | 'dueDate' | 'priority'
