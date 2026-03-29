<template>
  <div class="typing-wrapper">
    <div class="sentence-wrapper">
      <span
        v-for="(char, i) in store.sentence.split('')"
        :class="['letter', letterStatuses[i]]"
        :key="i"
        :ref="(el) => (letterRefs[i] = el as HTMLElement | null)"
        >{{ char }}</span
      >
      <span class="cursor"></span>
    </div>
    <input ref="inputRef" v-model="userInput" class="input" />
  </div>
</template>

<script setup lang="ts">
const store = useTypingStore();

const userInput = ref("");
const inputRef = ref<HTMLInputElement>();
const letterRefs = ref<(HTMLElement | null)[]>([]);

const letterStatuses = computed(() => {
  return store.sentence.split("").map((char, i) => {
    if (i < userInput.value.length) {
      return char === userInput.value[i] ? "correct" : "incorrect";
    }
    return "";
  });
});

const cursorPosition = computed(() => {
  const el = letterRefs.value[userInput.value.length - 1];
  if (el) {
    return {
      left: el.offsetLeft + el.offsetWidth,
      top: el.offsetTop,
    };
  }
  return { left: 0, top: 0 };
});

watch(userInput, (newVal) => {
  if (newVal.length === 1) {
    store.startGame();
  }
  if (store.sentence.length > 0 && newVal.length === store.sentence.length) {
    store.finishGame();
  }
});

defineExpose({
  focusInput() {
    inputRef.value?.focus();
  },
});
</script>

<style lang="scss" scoped>
.typing-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}
.sentence-wrapper {
  display: flex;
  flex-wrap: wrap;
  white-space: pre;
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

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
