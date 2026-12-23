<template>
  <li v-editable="block">
    {{ block.value }}
  </li>
</template>

<script setup>
defineProps({
  block: {
    type: Object,
    required: true,
  }
})
</script>
