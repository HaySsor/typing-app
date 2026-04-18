<template>
  <div class="hud-footer">
    <div class="hud-pill">
      <span class="led" /> {{ label }}
    </div>
  </div>
</template>

<script setup lang="ts">
const typingStore = useTypingStore();
const route = useRoute();

const label = computed(() => {
  if (route.path === '/stats') return 'HIGH SCORES';
  if (route.path === '/typing') {
    if (typingStore.isFinished) return 'POST-MATCH';
    if (typingStore.startTime) return 'LIVE MATCH';
    return 'CONFIGURE CRAB';
  }
  return 'MAIN MENU';
});
</script>

<style lang="scss" scoped>
.hud-footer {
  position: fixed;
  bottom: 14px;
  left: 20px;
  z-index: 10;
  display: flex;
  gap: 10px;
  align-items: center;
  pointer-events: none;
}

.hud-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  background: var(--ink);
  color: var(--cream);
  font-family: "Press Start 2P", monospace;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.led {
  width: 8px;
  height: 8px;
  background: var(--mint);
  display: inline-block;
  animation: blink 1s steps(2) infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
