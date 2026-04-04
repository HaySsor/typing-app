import { defineStore } from "pinia";

export const useTypingStore = defineStore("typing", () => {
  const sentence = ref<string>(
    "On a quiet evening, the little red crab sat beside the glowing screen and typed every word with surprising speed, hoping that each perfect sentence would beat the clock and set a brand new record. The room was silent except for the steady tapping of keys, and with every passing second the pressure grew stronger, forcing the crab to stay focused, ignore mistakes, and keep moving forward without hesitation. ",
  );
  const startTime = ref<number | null>(null);
  const endTime = ref<number | null>(null);
  const isFinished = ref<boolean>(false);
  const elapsedSeconds = ref<number>(0);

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

  function tick() {
    elapsedSeconds.value = (Date.now() - (startTime.value || 0)) / 1000;
  }

  return {
    sentence,
    startTime,
    endTime,
    isFinished,
    elapsedSeconds,
    tick,
    startGame,
    finishGame,
    result,
  };
});
