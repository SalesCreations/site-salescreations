<template>
  <div id="default-layout" class="container mx-auto px-8 lg:px-48 2xl:px-80">
    <SharedNavbar />
    <slot />
    <ButtonsButtonScroll />    
    <SharedFooter :image="$route.name === 'index'" />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();

const analyticPage = (eventName) => {
  // Segment defines `window.analytics`; it is missing without a write key or with an ad blocker
  window.analytics?.page(eventName);
}

watch(() => route.name, () => {
  analyticPage('Visited ' + route.name)
});
onMounted(() => analyticPage('App Loaded or refreshed'));
</script>