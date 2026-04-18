<template>
  <Nav />
  <div class="app-wrapper">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>

  <HudStatus />
</template>

<script lang="ts" setup>
const userStore = useUserStore();

onMounted(() => {
  userStore.updateGuestId();
});
</script>
