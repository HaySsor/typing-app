<template>
  <header class="header-wrapper">
    <h1 class="title">Start writing. Time is ticking.</h1>

    <p class="subtitle">
      {{ displayPhrase }}
      <span class="cursor">|</span>
    </p>

    <NuxtLink to="/typing" class="cta-button">
      Start Typing <Icon name="pixelarticons:arrow-right" />
    </NuxtLink>
  </header>
</template>

<script setup lang="ts">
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

  .title {
    font-size: 5.5rem;
    margin-bottom: 10px;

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

.cta-button {
  margin-top: 20px;
  padding: 16px 24px 16px 32px;
  background-color: #4963ff;
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
  box-shadow:
    0 6px 0 #2535cc,
    0 8px 6px rgba(0, 0, 0, 0.4);

  &:hover {
    transform: translateY(6px);
    box-shadow:
      0 0 0 #2535cc,
      0 2px 4px rgba(0, 0, 0, 0.3),
      inset 0 3px 6px rgba(0, 0, 0, 0.25);
  }
}
</style>
