<template>
  <div class="chip" :class="type">
    <span class="title">{{ title }}</span
    ><span class="value">{{ value }}</span>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  title: string;
  value: number;
  type: "mint" | "red" | "yellow";
}>();
</script>
<style lang="scss" scoped>
.chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  background: #fff;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);

  .title {
    font-family: "Press Start 2P", monospace;
    font-size: 10px;
    letter-spacing: 1px;
  }
  .value {
    font-family: "Press Start 2P", monospace;
    font-size: 22px;
  }

  &.mint {
    background: var(--mint);
  }
  &.red {
    background: var(--red);
    color: #fff;
  }
  &.yellow {
    background: var(--yellow);
  }
}
</style>
