// The `dark` class on <html> is the source of truth. An inline script in `nuxt.config.js` sets it before the
// page appears, so pages built without knowing the visitor's theme do not flash.
const STORAGE_KEY = 'theme'

const readSavedTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage can be blocked by the browser
    return null
  }
}

export const useTheme = () => {
  // False while rendering on the server and during hydration. Use the `dark:` classes for anything visible.
  const isDark = useState('theme-dark', () => false)

  const apply = (dark) => {
    document.documentElement.classList.toggle('dark', dark)
    isDark.value = dark
  }

  const toggleTheme = () => {
    apply(!isDark.value)
    try {
      localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
    } catch {
      // The choice then lasts until the page is reloaded
    }
  }

  // Follow the system only until the visitor chooses
  const onSystemChange = (event) => {
    if (!readSavedTheme()) apply(event.matches)
  }

  let systemTheme
  onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark')
    systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    systemTheme.addEventListener('change', onSystemChange)
  })
  onUnmounted(() => systemTheme?.removeEventListener('change', onSystemChange))

  return { isDark, toggleTheme }
}
