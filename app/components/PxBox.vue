<template>
  <div class="pxbox feature" :class="color">
    <h3 class="feature-title">{{ title }}</h3>
    <div class="feature-body">
      {{ description }}
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  color: "yellow" | "red" | "mint";
}>();
</script>
<style lang="scss" scoped>
.pxbox {
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
}

.feature {
  padding: 18px;
  width: 260px;

  &.yellow {
    background: var(--yellow);
    color: var(--ink);
  }
  &.red {
    background: var(--red);
    color: #fff;
  }
  &.mint {
    background: var(--mint);
    color: var(--ink);
  }
}
</style>
