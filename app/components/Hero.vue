<template>
  <header class="header-wrapper">
    <h1 class="title">Start writing. Time is ticking.</h1>

    <p class="subtitle">
      {{ displayPhrase }}
      <span class="cursor">|</span>
    </p>

    <VButton :isButton="false" href="/typing" buttonType="primary">
      Start Typing <Icon name="pixelarticons:arrow-right" />
    </VButton>
  </header>
</template>

<script setup lang="ts">
import VButton from "./VButton.vue";

const phrases = [
  "You have limited time",
  "Keep writing.",
  "Don’t overthink.",
  "Stay in flow.",
];

const displayPhrase = ref("");
const phraseIndex = ref(0);
const isDeleting = ref(false);
let timeout: ReturnType<typeof setTimeout>;

const typePhrase = () => {
  const current = phrases[phraseIndex.value];

  if (!current) return;

  if (!isDeleting.value) {
    displayPhrase.value = current.slice(0, displayPhrase.value.length + 1);

    if (displayPhrase.value === current) {
      isDeleting.value = true;
      timeout = setTimeout(typePhrase, 1500); // pauza przed kasowaniem
      return;
    }
  } else {
    displayPhrase.value = current.slice(0, displayPhrase.value.length - 1);

    if (displayPhrase.value === "") {
      isDeleting.value = false;
      phraseIndex.value = (phraseIndex.value + 1) % phrases.length;
    }
  }

  timeout = setTimeout(typePhrase, isDeleting.value ? 50 : 100);
};

onMounted(() => typePhrase());
onUnmounted(() => clearTimeout(timeout));
</script>

<style lang="scss" scoped>
.header-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 40px;
  min-height: 100vh;
  gap: 20px;
  font-family: "Pixelify Sans", sans-serif;
  padding-bottom: 80px;

  .title {
    font-size: 5.5rem;
    margin-bottom: 10px;
    text-align: center;

    color: #2b2a2a;
    font-weight: bold;
  }

  .subtitle {
    font-size: 1.8rem;
    text-align: center;
    color: #909295;
    min-height: 30px;
  }
  .cursor {
    margin-left: -5px;
    animation: blink 1s step-start infinite;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }
}
</style>
