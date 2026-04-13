<template>
  <div class="result-wrapper">
    <h3>Typing complete</h3>
    <div class="results-boxes-wrapper">
      <div class="stats-column">
        <ResultBox
          title="Wps"
          icon-name="pixelarticons:label-sharp"
          color="#0bcb7b"
          :value="store.result?.wpm"
        />
        <ResultBox
          :value="store.result?.rawWpm"
          title="Raw WPM"
          color="#ff0000"
          icon-name="pixelarticons:label-alt-multiple"
        />
        <ResultBox
          :value="store.result?.timeTaken"
          title="Typing Time"
          color="#f2a024"
          icon-name="pixelarticons:clock"
        />
      </div>
      <div class="user-column">
        <div class="crab-box">
          <CrabCanvas
            :color="userStore.crabColor"
            :width="350"
            :height="300"
            class="crab"
          />
          <span>{{ userStore.crabName }}</span>
        </div>

        <div class="crab-message">
          <span>"THOSE CLAWS ARE MOVING FAST TODAY!"</span>
        </div>

        <div class="play-again">
          <span>Play again <span class="color-text">SHIFT + R</span></span>
        </div>
      </div>
      <div class="stats-column">
        <ResultBox
          :value="store.result?.correct"
          title="Typing Correct"
          color="#0bcb7b"
          icon-name="pixelarticons:frame-check"
        />
        <ResultBox
          :value="store.result?.incorrect"
          title="Typing incorrect"
          color="#ff0000"
          icon-name="pixelarticons:frame-delete"
        />
        <ResultBox
          :value="Math.floor(store.accuracy) + '%'"
          title="Typing Accuracy"
          color="rgb(242, 160, 36)"
          icon-name="pixelarticons:frame-check"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  resetGame: () => void;
}>();

const userStore = useUserStore();

const handlerReset = (e: KeyboardEvent) => {
  if (e.shiftKey && e.key === "R") {
    e.preventDefault();
    props.resetGame();
  }
};

onMounted(async () => {
  document.addEventListener("keydown", handlerReset);
  await $fetch("/api/scores", {
    method: "POST",
    body: {
      guestId: userStore.guestId,
      name: userStore.crabName,
      crabColor: userStore.crabColor,
      wpm: store.result?.wpm,
      rawWpm: store.result?.rawWpm,
      accuracy: store.accuracy,
      timeLimit: store.timeLimit,
      correctKeystrokes: store.correctKeystrokes,
      incorrectKeystrokes: store.totalKeystrokes - store.correctKeystrokes,
      missedKeystrokes: store.missedKeystrokes,
      extraKeystrokes: store.extraKeystrokes,
    },
  });
});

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
  margin-top: 40px;
}
.result-wrapper h3 {
  font-family: "Pixelify Sans", sans-serif;
  font-size: 55px;
  color: var(--red-dark);
  text-shadow: 3px 3px 0px #333;
}

.results-boxes-wrapper {
  display: grid;
  width: 100%;
  grid-template-columns: 1fr 2fr 1fr;
  height: 100%;
  gap: 40px;
}

.stats-column {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.user-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
}
.crab-box {
  padding: 40px 40px;
  width: 100%;
  background-color: white;
  display: grid;
  place-items: center;
  aspect-ratio: 1/1;
  grid-template-rows: 1fr 0.2fr;
  width: 100%;
  border: 10px solid rgb(172, 169, 169);
  box-shadow: 8px 8px #333;
}
.crab-box span {
  font-size: 50px;
  color: v-bind("userStore.crabColor");
  text-shadow: 3px 3px 0px black;
}

.crab-message {
  padding: 20px 40px;
  background-color: white;
  display: flex;
  border: 5px solid rgb(172, 169, 169);
  box-shadow: 4px 4px #333;
  position: relative;
}

.crab-message span {
  font-size: 24px;
}

.crab-message::after {
  content: "";
  position: absolute;
  width: 15px;
  height: 15px;
  background-color: rgb(172, 169, 169);

  top: -10px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  z-index: -1;
}
.play-again span {
  font-size: 24px;
  color: #6b6969;
}
.play-again .color-text {
  color: var(--secondary-color);
  font-weight: bold;
}
</style>
