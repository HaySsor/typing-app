<template>
  <div class="result-wrapper">
    <h3>Results</h3>
    <div class="results-boxes-wrapper">
      <ResultBox
        color="rgb(242, 160, 36)"
        title="Your WPM"
        :value="store.result?.wpm"
      />
      <ResultBox
        color="#09b288"
        title="Accuracy"
        :value="Math.round(store.accuracy) + '%'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const store = useTypingStore();
</script>

<style lang="scss" scoped>
.result-wrapper {
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 100%;
  gap: 40px;
}
.result-wrapper h3 {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 32px;
  color: #333;
}

.results-boxes-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
}
</style>
