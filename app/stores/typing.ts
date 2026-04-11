export const useTypingStore = defineStore("typing", () => {
  // const sentence = ref<string>(
  //   "On a quiet evening, the little red crab sat beside the glowing screen and typed every word with surprising speed, hoping that each perfect sentence would beat the clock and set a brand new record. The room was silent except for the steady tapping of keys, and with every passing second the pressure grew stronger, forcing the crab to stay focused, ignore mistakes, and keep moving forward without hesitation. ",
  // );
  const sentence = ref<string>("test sentence");
  const timeLimit = ref<number>(60); // seconds
  const startTime = ref<number | null>(null);
  const endTime = ref<number | null>(null);
  const isFinished = ref<boolean>(false);
  const elapsedSeconds = ref<number>(0);
  const userInput = ref<string>("");
  const totalKeystrokes = ref<number>(0);
  const correctKeystrokes = ref<number>(0);

  function startGame() {
    startTime.value = Date.now();
    elapsedSeconds.value = timeLimit.value;
    endTime.value = null;
    isFinished.value = false;
    totalKeystrokes.value = 0;
    correctKeystrokes.value = 0;
    userInput.value = "";
  }

  const result = computed(() => {
    if (endTime.value) {
      const timeTaken = timeLimit.value; // przy limicie czasu to zawsze timeLimit
      const words = userInput.value
        .trim()
        .split(" ")
        .filter((w) => w.length > 0).length;
      const wpm = (words / timeTaken) * 60;
      return { timeTaken, wpm };
    }
    return null;
  });

  function finishGame() {
    endTime.value = new Date().getTime();
    isFinished.value = true;
  }

  const isTimeUp = computed(
    () => startTime.value !== null && elapsedSeconds.value <= 0,
  );

  const accuracy = computed(() => {
    return (correctKeystrokes.value / totalKeystrokes.value) * 100 || 0;
  });

  function tick() {
    elapsedSeconds.value =
      timeLimit.value - (Date.now() - (startTime.value || 0)) / 1000;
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
    isTimeUp,
    timeLimit,
    userInput,
    totalKeystrokes,
    correctKeystrokes,
    accuracy,
  };
});
