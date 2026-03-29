export const useTypingStore = defineStore("typing", () => {
  const sentence = ref<string>("The quick brown fox jumps over the lazy dog.");
  const startTime = ref<number | null>(null);
  const endTime = ref<number | null>(null);
  const isFinished = ref<boolean>(false);

  function startGame() {
    startTime.value = new Date().getTime();
    endTime.value = null;
    isFinished.value = false;
  }

  const result = computed(() => {
    if (startTime.value && endTime.value) {
      const timeTaken = (endTime.value - startTime.value) / 1000; // in seconds
      const words = sentence.value.split(" ").length;
      const wpm = (words / timeTaken) * 60; // words per minute
      return { timeTaken, wpm };
    }
    return null;
  });

  function finishGame() {
    endTime.value = new Date().getTime();
    isFinished.value = true;
  }

  return {
    sentence,
    startTime,
    endTime,
    isFinished,
    startGame,
    finishGame,
    result,
  };
});
