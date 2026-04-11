<template>
  <div class="typings-step-wrapper">
    <div class="time">
      {{ Math.ceil(store.startTime ? store.elapsedSeconds : store.timeLimit) }}s
    </div>

    <TypingBox :onFinish="endGame" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  endGame: () => void;
}>();

const store = useTypingStore();
</script>

<style lang="scss" scoped>
.typings-step-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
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
