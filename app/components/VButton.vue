<template>
  <NuxtLink v-if="!isButton" :href="href || ''" :class="['pxbtn', variant]">
    <slot />
  </NuxtLink>

  <button v-else :class="['pxbtn', variant]">
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "yellow" | "mint" | "red" | "cream";
    isButton?: boolean;
    href?: string;
  }>(),
  {
    variant: "yellow",
    isButton: true,
    href: "",
  },
);
</script>

<style lang="scss" scoped>
.pxbtn {
  font-family: "Press Start 2P", monospace;
  font-size: 14px;
  padding: 14px 22px;
  background: var(--yellow);
  color: var(--ink);
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
  cursor: pointer;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition:
    transform 80ms steps(2),
    box-shadow 80ms steps(2);

  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: calc(var(--px) -2px) calc(var(--px) -2px) 0 var(--ink);
  }
  &:active {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none;
    box-shadow: var(--px) var(--px) 0 var(--ink);
  }

  &.mint {
    background: var(--mint);
  }
  &.red {
    background: var(--red);
    color: #fff;
  }
  &.cream {
    background: var(--cream);
  }
}
</style>
