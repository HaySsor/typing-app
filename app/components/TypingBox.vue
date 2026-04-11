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
const props = defineProps<{
  onFinish: () => void;
}>();
const store = useTypingStore();

const userInput = ref("");
const inputRef = ref<HTMLInputElement>();
const letterRefs = ref<(HTMLElement | null)[]>([]);
let interval: ReturnType<typeof setInterval>;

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

watch(userInput, (newVal, oldVal) => {
  store.userInput = newVal;
  if (newVal.length > oldVal.length) {
    store.totalKeystrokes++;
    if (newVal[newVal.length - 1] === store.sentence[newVal.length - 1]) {
      store.correctKeystrokes++;
    }
  }
  if (newVal.length === 1 && !store.startTime) {
    store.startGame();
    interval = setInterval(store.tick, 1000);
  }
  if (store.sentence.length > 0 && newVal.length === store.sentence.length) {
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
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
