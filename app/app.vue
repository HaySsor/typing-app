<template>
  <Nav />
  <div class="app-wrapper">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script lang="ts" setup>
const userStore = useUserStore();

onMounted(() => {
  userStore.updateGuestId();
});
</script>
