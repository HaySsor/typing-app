<template>
  <div :class="['pxbox', 'typing-box', { shake }]" @click="inputRef?.focus()">
    <div class="typing-text">
      <template v-for="(group, gi) in wordGroups" :key="gi">
        <span v-if="group.isSpace" :class="['char', group.chars[0]?.status, { current: group.chars[0]?.index === currentIndex }]">&nbsp;</span>
        <span v-else class="word-wrap">
          <span
            v-for="item in group.chars"
            :class="['char', item.status, { current: item.index === currentIndex }]"
            :key="item.index"
          >{{ item.char }}</span>
        </span>
      </template>
    </div>
    <input
      ref="inputRef"
      v-model="userInput"
      class="hidden-input"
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
const shake = ref(false);
let interval: ReturnType<typeof setInterval>;

const triggerShake = () => {
  shake.value = true;
  setTimeout(() => (shake.value = false), 300);
};

const wordGroups = computed(() => {
  const inputWords = userInput.value.split(" ");
  const groups: { chars: { char: string; status: string; index: number }[]; isSpace?: boolean }[] = [];
  let globalIndex = 0;

  store.sentenceWords.forEach((sentenceWord, wordIndex) => {
    const inputWord = inputWords[wordIndex] ?? "";
    const maxLen = Math.max(sentenceWord.length, inputWord.length);
    const chars: { char: string; status: string; index: number }[] = [];

    for (let i = 0; i < maxLen; i++) {
      if (i >= sentenceWord.length) {
        chars.push({ char: inputWord[i]!, status: "extra", index: globalIndex++ });
      } else if (i < inputWord.length) {
        chars.push({ char: sentenceWord[i]!, status: inputWord[i] === sentenceWord[i] ? "ok" : "bad", index: globalIndex++ });
      } else {
        chars.push({ char: sentenceWord[i]!, status: "", index: globalIndex++ });
      }
    }

    groups.push({ chars });

    if (wordIndex < store.sentenceWords.length - 1) {
      groups.push({ chars: [{ char: " ", status: "", index: globalIndex++ }], isSpace: true });
    }
  });

  return groups;
});

const currentIndex = computed(() => {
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

  return cursorLetterIndex + 1;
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

  if (newVal.length === 1 && !store.startTime) {
    store.startGame();
    interval = setInterval(store.tick, 1000);
  }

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
        } else {
          triggerShake();
        }
      } else {
        store.extraKeystrokes++;
      }
    }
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
.typing-box {
  width: 100%;
  max-width: 1100px;
  padding: 36px 40px;
  background: #fff;
  min-height: 260px;
  cursor: text;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
}

.typing-text {
  font-family: "JetBrains Mono", monospace;
  font-size: 30px;
  line-height: 1.7;
  letter-spacing: 0.02em;
  user-select: none;
  white-space: normal;
  overflow-wrap: break-word;
}

.word-wrap {
  display: inline-block;
}

.char {
  color: #c4bdd0;
  transition: color 60ms;
}
.char.ok {
  color: var(--ink);
}
.char.bad {
  color: var(--red);
  background: rgba(255, 107, 107, 0.18);
}
.char.extra {
  color: var(--red-deep);
  background: rgba(224, 72, 72, 0.25);
}
.char.current {
  background: var(--yellow);
  color: var(--ink);
  animation: caretblink 0.6s steps(2) infinite;
}

@keyframes caretblink {
  50% {
    background: transparent;
  }
}

.shake {
  animation: shake 0.15s steps(2) 2;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}

.hidden-input {
  position: fixed;
  top: -9999px;
  left: -9999px;
  opacity: 0;
}
</style>
