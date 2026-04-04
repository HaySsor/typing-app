<template>
  <div class="typings-step-wrapper">
    <div class="time">{{ formatTime(store.elapsedSeconds) }}</div>
    <TypingBox />
  </div>
</template>

<script setup lang="ts">
const store = useTypingStore();
</script>

<style lang="scss" scoped>
.typings-step-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
}
.time {
  font-size: 24px;
  font-family: "Pixelify Sans", sans-serif;
  color: #333;

  background-color: aliceblue;
  padding: 5px 15px;
  border-radius: 5px;
}
</style>
