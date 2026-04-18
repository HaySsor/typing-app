<template>
  <div class="typing-stage">
    <div class="top-row">
      <div class="player-info">
        <CrabCanvas
          class="crab-bob"
          :color="userStore.crabColor || '#F21E1F'"
          :width="32"
          :height="32"
        />
        <div>
          <div class="player-label">PLAYER</div>
          <div class="player-name">{{ userStore.crabName || "PLAYER" }}</div>
        </div>
      </div>

      <div class="spacer" />

      <div class="tag-strip"><span class="led" /> LIVE</div>

      <div class="chip yellow">
        <span class="k">WPM</span>
        <span class="v">{{ liveWpm }}</span>
      </div>
      <div class="chip">
        <span class="k">ERRORS</span>
        <span class="v">{{ errors }}</span>
      </div>
      <div class="chip mint">
        <span class="k">TIME</span>
        <span class="v"
          >{{
            Math.ceil(store.startTime ? store.elapsedSeconds : store.timeLimit)
          }}s</span
        >
      </div>
    </div>

    <div class="timer-row">
      <div class="timer-wrap">
        <div
          :class="['timer-fill', timerClass]"
          :style="{ width: pctLeft + '%' }"
        />
      </div>
    </div>

    <TypingBox :onFinish="endGame" />

    <div class="hint-row">
      <div class="hint-text">
        {{ store.startTime ? "▸ typing in progress..." : "▸ just start typing to begin the clock" }}
      </div>
      <div class="tag-strip"><span class="dot" /> ESC TO QUIT</div>
      <VButton variant="cream" @click="quitGame">QUIT</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  endGame: () => void;
  quitGame: () => void;
}>();

const store = useTypingStore();
const userStore = useUserStore();

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') props.quitGame();
};
onMounted(() => window.addEventListener('keydown', handleEsc));
onUnmounted(() => window.removeEventListener('keydown', handleEsc));

const pctLeft = computed(() => {
  if (!store.startTime) return 100;
  return Math.max(0, (store.elapsedSeconds / store.timeLimit) * 100);
});

const timerClass = computed(() => {
  if (pctLeft.value < 25) return "danger";
  if (pctLeft.value < 50) return "warn";
  return "";
});

const liveWpm = computed(() => {
  if (!store.startTime) return 0;
  const elapsed = store.timeLimit - store.elapsedSeconds;
  if (elapsed < 1) return 0;
  return Math.round(store.correctKeystrokes / 5 / (elapsed / 60));
});

const errors = computed(() => {
  return store.totalKeystrokes - store.correctKeystrokes;
});
</script>

<style lang="scss" scoped>
.typing-stage {
  min-height: calc(100vh - 92px);
  padding: 40px 40px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  justify-content: center;
}

.top-row {
  display: flex;
  gap: 20px;
  align-items: center;
  width: 100%;
  max-width: 1100px;
}

.player-info {
  display: flex;
  gap: 14px;
  align-items: center;
}

.player-label {
  font-family: "Press Start 2P", monospace;
  font-size: 10px;
  color: var(--ink-soft);
  letter-spacing: 1px;
}

.player-name {
  font-family: "Press Start 2P", monospace;
  font-size: 18px;
  color: var(--ink);
}

.spacer {
  flex: 1;
}

.tag-strip {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  background: var(--ink);
  color: var(--yellow);
  padding: 6px 12px;
  font-family: "Press Start 2P", monospace;
  font-size: 10px;
  letter-spacing: 2px;
}

.led {
  width: 8px;
  height: 8px;
  background: var(--mint);
  display: inline-block;
  animation: blink 1s steps(2) infinite;
}

.dot {
  width: 8px;
  height: 8px;
  background: var(--red);
  display: inline-block;
}

.chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  background: #fff;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);

  .k {
    font-family: "Press Start 2P", monospace;
    font-size: 10px;
    letter-spacing: 1px;
  }
  .v {
    font-family: "Press Start 2P", monospace;
    font-size: 22px;
  }

  &.mint {
    background: var(--mint);
  }
  &.yellow {
    background: var(--yellow);
  }
  &.red {
    background: var(--red);
    color: #fff;
  }
}

.timer-row {
  width: 100%;
  max-width: 1100px;
}

.timer-wrap {
  width: 100%;
  background: #fff;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
  height: 28px;
  overflow: hidden;
}

.timer-fill {
  height: 100%;
  background: repeating-linear-gradient(
    135deg,
    var(--mint) 0 8px,
    var(--mint-deep) 8px 16px
  );
  transition: width 0.95s linear;

  &.warn {
    background: repeating-linear-gradient(
      135deg,
      var(--yellow) 0 8px,
      var(--yellow-deep) 8px 16px
    );
  }
  &.danger {
    background: repeating-linear-gradient(
      135deg,
      var(--red) 0 8px,
      var(--red-deep) 8px 16px
    );
  }
}

.hint-row {
  display: flex;
  gap: 18px;
  align-items: center;
}

.hint-text {
  font-family: "JetBrains Mono", monospace;
  font-size: 14px;
  color: var(--ink-soft);
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.crab-bob {
  animation: bob 1.2s steps(2) infinite;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}
</style>
