<template>
  <div class="result-box">
    <h4>{{ title }}</h4>

    <span>
      {{ value }}
    </span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  value?: string | number;
  color?: string;
}>();
</script>

<style lang="scss" scoped>
.result-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: white;
  border-left: 3px solid v-bind(color);
  border-radius: 5px;
  width: 100%;
}
.result-box h4 {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 18px;
  color: #333;
}
.result-box span {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 24px;
  color: v-bind(color);
}
</style>
