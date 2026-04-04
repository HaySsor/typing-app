<template>
  <div class="typing-game-wrapper">
    <div class="content-wrapper">
      <Transition name="out-in" mode="out-in">
        <CreateCrab v-if="step === 1" :startGame="() => nextStep(2)" />

        <TypingStep v-else :endGame="() => nextStep(3)" />
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import CrabCanvas from "~/components/CrabCanvas.vue";
import CreateCrab from "~/components/CreateCrab.vue";

const step = ref(2);

const nextStep = (stepValue: number) => {
  step.value = stepValue;
};
</script>

<style lang="scss" scoped>
.typing-game-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  min-height: calc(100svh - 80px);
  padding-bottom: 80px;
}
.content-wrapper {
  display: flex;
  width: 100%;
  gap: 10px;
}
</style>
