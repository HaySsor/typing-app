<template>
  <div class="nav-wrapper">
    <nav>
      <NuxtLink class="logo" to="/">
        <img src="/logo.png" alt="Crab Icon" width="100" height="100" />
        Crabby Typer
      </NuxtLink>

      <ul>
        <li v-if="route.path === '/stats'">
          <NuxtLink to="/typing">Play</NuxtLink>
        </li>
        <li v-if="route.path !== '/stats'">
          <NuxtLink to="/stats">Stats</NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
</script>

<style lang="scss" scoped>
.nav-wrapper {
  display: flex;
  width: 100%;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 30px;
  font-family: "Pixelify Sans", sans-serif;
  font-size: 30px;
  text-decoration: none;
  color: #333;
}
.logo img {
  margin: -30px;
}
ul {
  display: flex;
  gap: 20px;
  list-style: none;
}
li {
  font-size: 18px;
}
a:not(.logo) {
  text-decoration: none;
  color: #333;
  transition: color 0.3s;
  &:hover {
    color: #007bff;
  }
}
</style>
