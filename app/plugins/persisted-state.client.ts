import { useTodoStore } from '~/stores/todos'

const TODOS_KEY = 'taskflow-todos'

// Restoring/persisting after `app:mounted` (post-hydration) avoids Vue's
// SSR/client hydration-mismatch checks, which never patch the real DOM.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    const todoStore = useTodoStore()

    const raw = localStorage.getItem(TODOS_KEY)
    if (raw) {
      try {
        todoStore.$patch(JSON.parse(raw))
      } catch {
        // ignore malformed data
      }
    }

    todoStore.$subscribe((_mutation, state) => {
      localStorage.setItem(TODOS_KEY, JSON.stringify(state))
    })
  })
})
