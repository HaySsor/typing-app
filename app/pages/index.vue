<template>
  <div class="app-wrapper">
    <Hero />
    <!-- <TypingBox ref="typingBoxRef" :sentence="'Hello, world!'" /> -->
  </div>
</template>

<script setup lang="ts">
import TypingBox from "~/components/TypingBox.vue";

const typingBoxRef = ref<InstanceType<typeof TypingBox>>();

function startGame() {
  typingBoxRef.value?.focusInput();
}
</script>

<style lang="scss" scoped></style>
