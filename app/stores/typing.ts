export const useTypingStore = defineStore("typing", () => {
  const SAMPLE_TEXTS = [
    "The salty breeze drifted across the quiet shore as tiny crabs scuttled between the rocks. Each wave left behind shells and seaweed, forming little treasures for anyone paying attention.",
    "Pixel by pixel, the world came to life on the old green screen. A hero jumped, a coin spun, and somewhere a distant chiptune loop began its cheerful march through the afternoon.",
    "Good typists are like crabs on a mission. They move sideways, they strike fast, and they never drop what they are holding. Keep your claws quick and your pincers sharper than yesterday.",
  ];

  const sentence = ref<string>(SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)]!);
  const timeLimit = ref<number>(60); // seconds
  const startTime = ref<number | null>(null);
  const endTime = ref<number | null>(null);
  const isFinished = ref<boolean>(false);
  const elapsedSeconds = ref<number>(0);
  const userInput = ref<string>("");
  const totalKeystrokes = ref<number>(0);
  const correctKeystrokes = ref<number>(0);

  const sentenceWords = computed(() => sentence.value.trim().split(" "));
  const inputWords = computed(() => userInput.value.split(" "));

  const missedKeystrokes = ref<number>(0);
  const extraKeystrokes = ref<number>(0);

  function startGame() {
    startTime.value = Date.now();
    elapsedSeconds.value = timeLimit.value;
    endTime.value = null;
    isFinished.value = false;
    totalKeystrokes.value = 0;
    correctKeystrokes.value = 0;
    userInput.value = "";
    missedKeystrokes.value = 0;
    extraKeystrokes.value = 0;
  }

  function resetGame() {
    startTime.value = null;
    endTime.value = null;
    isFinished.value = false;
    userInput.value = "";
    totalKeystrokes.value = 0;
    correctKeystrokes.value = 0;
    elapsedSeconds.value = 0;
    missedKeystrokes.value = 0;
    extraKeystrokes.value = 0;
    sentence.value = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)]!;
  }

  const isGameFinished = computed(() => {
    if (inputWords.value.length !== sentenceWords.value.length) return false;
    const lastInputWord = inputWords.value[inputWords.value.length - 1];
    const lastSentenceWord =
      sentenceWords.value[sentenceWords.value.length - 1];
    return lastInputWord === lastSentenceWord;
  });

  const result = computed(() => {
    if (endTime.value) {
      const timeTaken = timeLimit.value; // przy limicie czasu to zawsze timeLimit
      const words = userInput.value
        .trim()
        .split(" ")
        .filter((w) => w.length > 0).length;
      const wpm = (words / timeTaken) * 60;
      const rawWpm = totalKeystrokes.value / 5 / (timeTaken / 60);
      const correct = correctKeystrokes.value;
      const incorrect = totalKeystrokes.value - correctKeystrokes.value;
      const missed =
        sentence.value.length - userInput.value.length > 0
          ? sentence.value.length - userInput.value.length
          : 0;
      const extra = 0;

      return { timeTaken, wpm, rawWpm, correct, incorrect, missed, extra };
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
    sentenceWords,
    inputWords,
    isGameFinished,
    resetGame,
    missedKeystrokes,
    extraKeystrokes,
  };
});
