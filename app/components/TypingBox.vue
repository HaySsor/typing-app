<template>
  <div class="typing-wrapper">
    <div class="sentence-wrapper">
      <span
        v-for="(item, i) in letterStatuses"
        :class="['letter', item.status]"
        :key="i"
        :ref="(el) => (letterRefs[i] = el as HTMLElement | null)"
        >{{ item.char }}</span
      >
      <span class="cursor"></span>
    </div>
    <input
      ref="inputRef"
      v-model="userInput"
      class="input"
      @keydown="handleKeydown"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  onFinish: () => void;
}>();
const store = useTypingStore();

const userInput = ref("");
const inputRef = ref<HTMLInputElement>();
const letterRefs = ref<(HTMLElement | null)[]>([]);
let interval: ReturnType<typeof setInterval>;

const letterStatuses = computed(() => {
  const inputWords = userInput.value.split(" ");
  const result: { char: string; status: string }[] = [];

  store.sentenceWords.forEach((sentenceWord, wordIndex) => {
    const inputWord = inputWords[wordIndex] ?? "";
    const maxLen = Math.max(sentenceWord.length, inputWord.length);

    for (let i = 0; i < maxLen; i++) {
      if (i >= sentenceWord.length) {
        result.push({ char: inputWord[i]!, status: "extra" });
      } else if (i < inputWord.length) {
        result.push({
          char: sentenceWord[i]!,
          status: inputWord[i] === sentenceWord[i] ? "correct" : "incorrect",
        });
      } else {
        result.push({ char: sentenceWord[i]!, status: "" });
      }
    }

    if (wordIndex < store.sentenceWords.length - 1) {
      result.push({ char: " ", status: "" });
    }
  });

  return result;
});

const cursorPosition = computed(() => {
  const inputWords = userInput.value.split(" ");
  let letterIndex = 0;
  let cursorLetterIndex = -1;

  for (let w = 0; w < store.sentenceWords.length; w++) {
    const sentenceWord = store.sentenceWords[w]!;
    const inputWord = inputWords[w] ?? "";
    const maxLen = Math.max(sentenceWord.length, inputWord.length);

    if (inputWord.length > 0) {
      cursorLetterIndex = letterIndex + inputWord.length - 1;
    }

    letterIndex += maxLen;

    if (w < store.sentenceWords.length - 1) {
      if (w < inputWords.length - 1) {
        cursorLetterIndex = letterIndex;
      }
      letterIndex++;
    }
  }

  const el =
    cursorLetterIndex >= 0 ? letterRefs.value[cursorLetterIndex] : null;
  if (el) {
    return { left: el.offsetLeft + el.offsetWidth, top: el.offsetTop };
  }
  return { left: 0, top: 0 };
});

const handleKeydown = (e: KeyboardEvent) => {
  const words = userInput.value.split(" ");
  const currentWordIndex = words.length - 1;
  const currentWord = words[currentWordIndex];
  const targetWord = store.sentenceWords[currentWordIndex];

  const isLastWord = currentWordIndex === store.sentenceWords.length - 1;

  if (e.key === " ") {
    if (isLastWord) e.preventDefault();
    return;
  }

  if (
    isLastWord &&
    e.key.length === 1 &&
    (currentWord?.length ?? 0) >= (targetWord?.length ?? 0)
  ) {
    e.preventDefault();
  }
};

watch(userInput, (newVal, oldVal) => {
  store.userInput = newVal;

  if (newVal.length > oldVal.length) {
    const lastChar = newVal[newVal.length - 1];
    if (lastChar === " ") {
      const inputWords = newVal.trimEnd().split(" ");
      const wordIndex = inputWords.length - 1;
      const typedWord = inputWords[wordIndex] ?? "";
      const sentenceWord = store.sentenceWords[wordIndex];
      if (sentenceWord && typedWord.length < sentenceWord.length) {
        store.totalKeystrokes += sentenceWord.length - typedWord.length;
        store.missedKeystrokes += sentenceWord.length - typedWord.length;
      }
    } else {
      store.totalKeystrokes++;
      const inputWords = newVal.split(" ");
      const currentWordIndex = inputWords.length - 1;
      const currentWord = inputWords[currentWordIndex] ?? "";
      const charPos = currentWord.length - 1;
      const sentenceWord = store.sentenceWords[currentWordIndex];
      if (sentenceWord && charPos >= 0 && charPos < sentenceWord.length) {
        if (currentWord[charPos] === sentenceWord[charPos]) {
          store.correctKeystrokes++;
        }
      } else {
        store.extraKeystrokes++;
      }
    }
  }

  if (newVal.length === 1 && !store.startTime) {
    store.startGame();
    interval = setInterval(store.tick, 1000);
  }

  const inputWords = newVal.split(" ");
  const lastInputWord = inputWords[inputWords.length - 1];
  const lastSentenceWord = store.sentenceWords[store.sentenceWords.length - 1];
  const isFinished =
    inputWords.length === store.sentenceWords.length &&
    (lastInputWord?.length ?? 0) === lastSentenceWord?.length;

  if (isFinished) {
    store.finishGame();
    clearInterval(interval);
    props.onFinish?.();
  }
});

watch(
  () => store.isTimeUp,
  (isUp) => {
    if (isUp) {
      store.finishGame();
      clearInterval(interval);
      props.onFinish?.();
    }
  },
);

defineExpose({
  focusInput() {
    inputRef.value?.focus();
  },
});

onUnmounted(() => clearInterval(interval));
onMounted(() => {
  inputRef.value?.focus();
});
</script>

<style lang="scss" scoped>
.typing-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  gap: 20px;
}
.sentence-wrapper {
  display: flex;
  flex-wrap: wrap;
  white-space: pre;
  column-gap: 2px;
  justify-content: center;
}
.letter {
  font-size: 24px;
  font-weight: bold;
  color: gray;
}
.correct {
  color: lightgreen;
}
.incorrect {
  color: lightcoral;
}
.extra {
  color: darkred;
}
.cursor {
  width: 3px;
  height: 25px;
  background-color: gray;
  animation: blink 1s step-start infinite;
  position: absolute;
  top: 2px;
  left: 0;
  transition: 0.2s ease;
  transform: translate(
    v-bind("cursorPosition.left + 'px'"),
    v-bind("cursorPosition.top + 'px'")
  );
}
.input {
  position: fixed;
  top: -9999px;
  left: -9999px;
  opacity: 0;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
