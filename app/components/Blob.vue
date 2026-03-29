<template>
  <div class="blob"></div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    firstColor: string;
    secondColor: string;
    top: string;
    left: string;
    width: string;
    height: string;
    blur?: number;
  }>(),
  {
    blur: 100,
  },
);
</script>

<style lang="scss" scoped>
.blob {
  position: absolute;
  top: v-bind("top");
  left: v-bind("left");
  width: v-bind("width");
  height: v-bind("height");
  background: conic-gradient(v-bind("firstColor"), v-bind("secondColor"));
  border-radius: 50%;
  filter: blur(v-bind("blur + 'px'"));
}
</style>
