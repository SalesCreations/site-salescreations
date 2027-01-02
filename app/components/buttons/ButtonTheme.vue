<template>
  <button
    type="button"
    class="button-theme p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
    :aria-label="$t('darkMode')"
    :title="$t('darkMode')"
    :aria-pressed="isDark"
    @click="toggleTheme"
  >
    <!-- CSS chooses the icon, because the server does not know the visitor's theme -->
    <svg
      class="w-6 h-6 dark:hidden"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
    <svg
      class="w-6 h-6 hidden dark:block"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  </button>
</template>

<script setup>
const { isDark, toggleTheme } = useTheme()
</script>
