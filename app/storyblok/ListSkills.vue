<template>
  <div v-editable="block" class="list-skill">
    <div
      v-for="skill in block.skill"
      :key="skill._uid"
      class="card-skill-capsule"
    >
      <CardsCardSkill :skill="skill" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  block: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="postcss">
  .list-skill {
    @apply grid gap-5 grid-cols-10
  }
  .card-skill-capsule {
    @apply col-span-10 md:col-span-5 flex flex-wrap content-center
  }
</style>