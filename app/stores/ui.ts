import { defineStore } from 'pinia'

// Cookie-backed (not localStorage) so the server render and the first client
// render agree on the theme, avoiding a hydration mismatch on every themed element.
export const useUiStore = defineStore('ui', () => {
  const darkMode = useCookie<boolean>('taskflow-dark-mode', {
    default: () => false,
    maxAge: 60 * 60 * 24 * 365,
  })

  function toggleDarkMode() {
    darkMode.value = !darkMode.value
  }

  return { darkMode, toggleDarkMode }
})
