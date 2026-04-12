<template>
  <div class="result-box">
    <div class="left-side">
      <Icon v-if="iconName" :name="iconName" />
      <h4>{{ title }}</h4>
    </div>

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
  iconName?: string;
}>();
</script>

<style lang="scss" scoped>
.result-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  background-color: white;
  border: 3px solid v-bind(color);
  width: 100%;
  box-shadow: 2px 2px 0 #333;
}
.left-side {
  display: flex;
  gap: 8px;
  align-items: center;
}
.result-box h4 {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 18px;
  color: #333;
  text-transform: uppercase;
}
.result-box span {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 30px;
  color: v-bind(color);
}
</style>
