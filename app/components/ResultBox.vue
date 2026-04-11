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
  justify-content: center;
  flex-direction: column;
  padding: 20px 40px;
  background-color: white;
  border-left: 3px solid v-bind(color);
  border-radius: 5px;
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
