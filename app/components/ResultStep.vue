<template>
  <div class="stage result-stage">
    <div class="tag-strip"><span class="dot" /> RESULTS <span class="dot mint" /></div>

    <h2 class="title">
      <span class="r">TYPING</span> <span class="y">COMPLETE</span>
    </h2>

    <div class="result-grid">
      <!-- LEFT chips -->
      <div class="chips-col">
        <div class="chip mint"><span class="k">WPM</span><span class="v">{{ Math.round(store.result?.wpm ?? 0) }}</span></div>
        <div class="chip red"><span class="k">RAW WPM</span><span class="v">{{ Math.round(store.result?.rawWpm ?? 0) }}</span></div>
        <div class="chip yellow"><span class="k">TIME</span><span class="v">{{ store.result?.timeTaken }}s</span></div>
      </div>

      <!-- CENTER crab card -->
      <div class="crab-card">
        <CrabCanvas :color="userStore.crabColor || '#FF6B6B'" :width="200" :height="200" class="crab-bob" />
        <div class="crab-name" :style="{ color: userStore.crabColor || '#FF6B6B' }">
          {{ userStore.crabName }}
        </div>
        <div class="divider" />
        <div class="rank-row">
          <div class="rank-label">RANK</div>
          <div class="rank-value" :style="{ color: rankColor }">{{ rank }}</div>
        </div>
      </div>

      <!-- RIGHT chips -->
      <div class="chips-col">
        <div class="chip mint"><span class="k">CORRECT</span><span class="v">{{ store.result?.correct }}</span></div>
        <div class="chip red"><span class="k">INCORRECT</span><span class="v">{{ store.result?.incorrect }}</span></div>
        <div class="chip yellow"><span class="k">ACCURACY</span><span class="v">{{ Math.floor(store.accuracy) }}%</span></div>
      </div>
    </div>

    <div class="bubble">"{{ quote }}"</div>

    <div class="action-row">
      <VButton variant="cream" @click="goHome">◀ HOME</VButton>
      <VButton variant="mint" @click="resetGame">
        ↻ PLAY AGAIN <span class="shortcut">SHIFT+R</span>
      </VButton>
      <VButton variant="cream" :isButton="false" href="/stats">🏆 LEADERBOARD</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  resetGame: () => void;
  goHome: () => void;
}>();

const store = useTypingStore();
const userStore = useUserStore();

const CRAB_QUOTES = {
  fast: ["THOSE CLAWS ARE MOVING FAST TODAY!", "YOU TYPE LIKE A CRAB ON CAFFEINE!", "PINCERS OF STEEL!"],
  mid:  ["NOT BAD, LITTLE CRAB!", "STEADY AS THE TIDE.", "KEEP CLICKING THOSE CLAWS."],
  slow: ["EVEN HERMIT CRABS TYPE FASTER...", "TAKE A BREATH, SHELLBACK.", "PRACTICE MAKES A SHARPER CLAW!"],
};

const wpm = computed(() => store.result?.wpm ?? 0);

const quoteTier = computed(() => wpm.value >= 45 ? 'fast' : wpm.value >= 25 ? 'mid' : 'slow');
const quote = computed(() => {
  const arr = CRAB_QUOTES[quoteTier.value];
  return arr[Math.floor(Math.random() * arr.length)];
});

const rank = computed(() => {
  if (wpm.value >= 80) return 'S';
  if (wpm.value >= 60) return 'A';
  if (wpm.value >= 40) return 'B';
  if (wpm.value >= 25) return 'C';
  return 'D';
});

const rankColor = computed(() => ({
  S: 'var(--yellow-deep)',
  A: 'var(--mint-deep)',
  B: 'var(--mint)',
  C: 'var(--red)',
  D: 'var(--ink-soft)',
}[rank.value]));

const handleKeydown = (e: KeyboardEvent) => {
  if (e.shiftKey && (e.key === 'R' || e.key === 'r')) {
    e.preventDefault();
    props.resetGame();
  }
};

onMounted(async () => {
  document.addEventListener('keydown', handleKeydown);
  await $fetch('/api/scores', {
    method: 'POST',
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

onUnmounted(() => document.removeEventListener('keydown', handleKeydown));
</script>

<style lang="scss" scoped>
.result-stage {
  min-height: calc(100vh - 92px);
  padding: 48px 40px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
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
.dot { width: 8px; height: 8px; background: var(--red); display: inline-block; }
.dot.mint { background: var(--mint); }

.title {
  font-family: "Press Start 2P", monospace;
  font-size: 42px;
  color: var(--ink);
  text-align: center;
}
.r { color: var(--red); }
.y { color: var(--yellow-deep); }

.result-grid {
  display: grid;
  grid-template-columns: 260px 360px 260px;
  gap: 28px;
  align-items: start;
}

.chips-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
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

  .k { font-family: "Press Start 2P", monospace; font-size: 10px; letter-spacing: 1px; }
  .v { font-family: "Press Start 2P", monospace; font-size: 22px; }

  &.mint { background: var(--mint); }
  &.red { background: var(--red); color: #fff; }
  &.yellow { background: var(--yellow); }
}

.crab-card {
  background: #fff;
  padding: 24px;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink), calc(var(--px)*3) calc(var(--px)*3) 0 rgba(43,36,56,0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.crab-bob {
  animation: bob 1.2s steps(2) infinite;
}
@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.crab-name {
  font-family: "Press Start 2P", monospace;
  font-size: 18px;
  text-shadow: 2px 2px 0 var(--ink);
}

.divider {
  width: 100%;
  height: var(--px);
  background: repeating-linear-gradient(to right, var(--ink) 0 8px, transparent 8px 16px);
}

.rank-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.rank-label {
  font-family: "Press Start 2P", monospace;
  font-size: 10px;
  color: var(--ink-soft);
}
.rank-value {
  font-family: "Press Start 2P", monospace;
  font-size: 48px;
  text-shadow: 3px 3px 0 var(--ink);
}

.bubble {
  position: relative;
  padding: 14px 20px;
  background: #fff;
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
  font-family: "VT323", monospace;
  font-size: 26px;
  max-width: 600px;
  text-align: center;

  &::before {
    content: "";
    position: absolute;
    top: calc(var(--px) * -1 - 12px);
    left: 50%;
    transform: translateX(-50%);
    width: 16px;
    height: 16px;
    background: #fff;
    border: var(--px) solid var(--ink);
    border-right: none;
    border-bottom: none;
  }
}

.action-row {
  display: flex;
  gap: 14px;
  align-items: center;
}

.shortcut {
  font-family: "JetBrains Mono", monospace;
  font-size: 11px;
  opacity: 0.7;
}
</style>
