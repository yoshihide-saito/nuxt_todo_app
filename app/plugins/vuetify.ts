import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    theme: {
      defaultTheme: 'light',
      themes: {
        light: {
          dark: false,
          colors: {
            primary: '#4F46E5',
            secondary: '#6366F1',
            accent: '#EC4899',
            background: '#F8FAFC',
            surface: '#FFFFFF',
            error: '#EF4444',
            success: '#22C55E',
            warning: '#F59E0B',
          },
        },
        dark: {
          dark: true,
          colors: {
            primary: '#818CF8',
            secondary: '#A5B4FC',
            accent: '#F472B6',
            background: '#0F172A',
            surface: '#1E293B',
            error: '#F87171',
            success: '#4ADE80',
            warning: '#FBBF24',
          },
        },
      },
    },
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: { mdi },
    },
    defaults: {
      VCard: { rounded: 'lg' },
      VBtn: { rounded: 'lg' },
      VTextField: { variant: 'outlined', density: 'comfortable' },
      VSelect: { variant: 'outlined', density: 'comfortable' },
      VTextarea: { variant: 'outlined', density: 'comfortable' },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
