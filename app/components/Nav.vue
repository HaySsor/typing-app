<template>
  <div class="topbar">
    <div class="nav-wrapper">
      <NuxtLink class="brand" to="/">
        <img
          class="brand-mark"
          src="/logo.png"
          alt="Crab Icon"
          width="48"
          height="48"
        />
        <span class="brand-text"
          >CRABBY <span class="brand-text-red">TYPER</span></span
        >
      </NuxtLink>

      <div class="nav">
        <VButton v-if="route.path === '/stats'" :isButton="false" href="/typing"
          >Play</VButton
        >
        <VButton v-if="route.path !== '/stats'" :isButton="false" href="/stats"
          >Stats</VButton
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
</script>

<style lang="scss" scoped>
.topbar {
  padding: 20px 40px;
  border-bottom: var(--px) solid var(--ink);
  background: var(--cream-2);
  position: relative;
}
.topbar::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(var(--px) * -1 - 6px);
  height: 2px;
  background: var(--ink);
  opacity: 0.15;
}
.nav-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
}
.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}
.brand-mark {
  animation: bob 1.2s steps(2) infinite;
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}
.brand-text {
  font-family: "Press Start 2P", monospace;
  font-size: 20px;
  color: var(--ink);
}
.brand-text-red {
  color: var(--red);
}
.nav {
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
