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
        :value="Math.floor(store.accuracy) + '%'"
      />
      <ResultBox
        color="#b4549c"
        title="Raw WPM"
        :value="store.result?.rawWpm"
      />
      <ResultBox
        color="#333"
        title="Time taken"
        :value="Math.ceil(store.result?.timeTaken || 0) + 's'"
      />
      <ResultBox
        color="#333"
        title="Total keystrokes"
        :value="store.totalKeystrokes"
      />
      <ResultBox
        color="#333"
        title="Correct keystrokes"
        :value="store.correctKeystrokes"
      />
      <ResultBox
        color="#333"
        title="Incorrect keystrokes"
        :value="store.totalKeystrokes - store.correctKeystrokes"
      />
      <ResultBox
        color="#333"
        title="Missed keystrokes"
        :value="store.missedKeystrokes"
      />
      <ResultBox
        color="#333"
        title="Extra keystrokes"
        :value="store.extraKeystrokes"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  resetGame: () => void;
}>();

const handlerReset = (e: KeyboardEvent) => {
  if (e.shiftKey && e.key === "R") {
    e.preventDefault();
    props.resetGame();
  }
};

onMounted(() => document.addEventListener("keydown", handlerReset));
onUnmounted(() => document.removeEventListener("keydown", handlerReset));

const store = useTypingStore();
</script>

<style lang="scss" scoped>
.result-wrapper {
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 100%;
  gap: 20px;
}
.result-wrapper h3 {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 32px;
  color: #333;
}

.results-boxes-wrapper {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}
</style>
