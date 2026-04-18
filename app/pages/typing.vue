<template>
  <div class="typing-game-wrapper">
    <div class="content-wrapper">
      <Transition name="out-in" mode="out-in">
        <CreateCrab v-if="step === 1" :startGame="() => nextStep(2)" />

        <TypingStep
          v-else-if="step === 2"
          :endGame="() => nextStep(3)"
          :quitGame="() => { store.resetGame(); nextStep(1); }"
        />

        <ResultStep v-else-if="step === 3" :resetGame="resetGame" :goHome="() => nextStep(1)" />
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
const step = ref(1);
const store = useTypingStore();

const resetGame = () => {
  store.resetGame();
  nextStep(2);
};

const nextStep = (stepValue: number) => {
  step.value = stepValue;
};
</script>

<style lang="scss" scoped>
.typing-game-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  padding-bottom: 80px;
}
.content-wrapper {
  display: flex;
  width: 100%;
  gap: 10px;
}
</style>
