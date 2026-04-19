<template>
  <div class="stage setup-stage">
    <div class="tag-strip">
      <span class="dot" /> PLAYER SETUP <span class="dot mint" />
    </div>

    <h2 class="title">
      <span class="red">NAME</span> YOUR <span class="yellow">CRAB</span>
    </h2>

    <div class="setup-grid">
      <!-- LEFT: crab preview -->
      <div class="crab-card" @click="cycleColor">
        <div class="card-label">YOUR FIGHTER</div>
        <CrabCanvas
          class="crab-bob"
          :color="selectedColor.hex"
          :width="270"
          :height="220"
        />
        <div class="crab-name-display" :style="{ color: selectedColor.hex }">
          {{ userName.trim() || "???" }}
        </div>
        <div class="card-hint">click crab to cycle color</div>
      </div>

      <!-- RIGHT: controls -->
      <div class="controls">
        <div class="control-group">
          <div class="control-label">
            <Icon name="pixelarticons:label" size="24" />
            CRAB NAME
          </div>
          <input
            class="pxinput"
            placeholder="NAME..."
            maxlength="14"
            v-model="userName"
            @input="userName = userName.toUpperCase()"
          />
        </div>

        <div class="control-group">
          <div class="control-label">
            <Icon name="pixelarticons:chess" size="24" />
            SHELL COLOR
          </div>
          <div class="swatches">
            <div
              v-for="c in COLORS"
              :key="c.id"
              :class="['swatch', { active: selectedColor.id === c.id }]"
              :style="{ background: c.hex }"
              @click="selectedColor = c"
              :title="c.label"
            />
          </div>
          <div class="color-label">▸ {{ selectedColor.label }}</div>
        </div>

        <div class="control-group">
          <div class="control-label">
            <Icon name="pixelarticons:clock" size="24" />
            TIME LIMIT
          </div>
          <div class="time-opts">
            <div
              v-for="t in [15, 30, 60, 120]"
              :key="t"
              :class="['time-opt', { active: userTime === t }]"
              @click="setUserTime(t)"
            >
              {{ t }}s
            </div>
          </div>
        </div>

        <div class="action-row">
          <VButton variant="mint" :disabled="!canStart" @click="handleStartGame"
            >BEGIN ▶</VButton
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  startGame: () => void;
}>();

const COLORS = [
  { id: "red", label: "CORAL", hex: "#FF6B6B" },
  { id: "yellow", label: "BUTTER", hex: "#FFE66D" },
  { id: "mint", label: "MINT", hex: "#95E1D3" },
  { id: "pink", label: "BLUSH", hex: "#FFB5C5" },
  { id: "blue", label: "LAGOON", hex: "#7EC8E3" },
  { id: "purple", label: "GRAPE", hex: "#B297E3" },
];

const store = useTypingStore();
const userStore = useUserStore();

const userName = ref("");
const selectedColor = ref(COLORS[0]!);
const userTime = ref(60);

const canStart = computed(() => userName.value.trim().length >= 2);

const cycleColor = () => {
  const idx = COLORS.findIndex((c) => c.id === selectedColor.value.id);
  selectedColor.value = COLORS[(idx + 1) % COLORS.length]!;
};

const setUserTime = (t: number) => {
  userTime.value = t;
  store.timeLimit = t;
};

const handleStartGame = () => {
  if (!canStart.value) return;
  userStore.crabName = userName.value.trim();
  userStore.crabColor = selectedColor.value.hex;
  props.startGame();
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "Enter" && canStart.value) handleStartGame();
};

onMounted(() => document.addEventListener("keydown", handleKeydown));
onUnmounted(() => document.removeEventListener("keydown", handleKeydown));
</script>

<style lang="scss" scoped>
.setup-stage {
  padding: 48px 40px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  justify-content: center;
  width: 100%;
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
.dot {
  width: 8px;
  height: 8px;
  background: var(--red);
  display: inline-block;
}
.dot.mint {
  background: var(--mint);
}

.title {
  font-family: "Press Start 2P", monospace;
  font-size: 42px;
  color: var(--ink);
  text-align: center;
  text-shadow: 4px 0 0 var(--red);
}
.red {
  color: var(--red);
  text-shadow: 4px 0 0 var(--ink);
}
.yellow {
  color: var(--yellow-deep);
  text-shadow: 4px 0 0 var(--ink);
}

.setup-grid {
  display: grid;
  grid-template-columns: 380px 360px;
  gap: 40px;
  align-items: start;
}

.crab-card {
  background: #fff;
  padding: 24px;
  border: var(--px) solid var(--ink);
  box-shadow:
    var(--px) var(--px) 0 var(--ink),
    calc(var(--px) * 3) calc(var(--px) * 3) 0 rgba(43, 36, 56, 0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  cursor: pointer;
}

.card-label {
  font-family: "Press Start 2P", monospace;
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--ink-soft);
}

.crab-bob {
  animation: bob 1.2s steps(2) infinite;
  padding: 15px;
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

.crab-name-display {
  font-family: "Press Start 2P", monospace;
  font-size: 18px;
  text-shadow: 2px 2px 0 var(--ink);
}

.card-hint {
  font-family: "JetBrains Mono", monospace;
  font-size: 13px;
  color: var(--ink-soft);
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.control-label {
  font-family: "Press Start 2P", monospace;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 8px;
}

.pxinput {
  font-family: "Press Start 2P", monospace;
  font-size: 20px;
  padding: 16px 20px;
  background: #fff;
  color: var(--ink);
  border: var(--px) solid var(--ink);
  box-shadow: inset 2px 2px 0 rgba(43, 36, 56, 0.15);
  width: 100%;
  outline: none;

  &:focus {
    background: var(--yellow);
  }
  &::placeholder {
    color: var(--ink-soft);
    opacity: 0.5;
  }
}

.swatches {
  display: flex;
  gap: 10px;
}

.swatch {
  width: 36px;
  height: 36px;
  border: var(--px) solid var(--ink);
  box-shadow: 2px 2px 0 var(--ink);
  cursor: pointer;

  &.active {
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
    outline: 2px dashed var(--ink);
    outline-offset: 2px;
  }
}

.color-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 14px;
  color: var(--ink-soft);
}

.time-opts {
  display: flex;
  gap: 10px;
}

.time-opt {
  font-family: "Press Start 2P", monospace;
  font-size: 13px;
  padding: 10px 14px;
  border: var(--px) solid var(--ink);
  background: #fff;
  cursor: pointer;
  box-shadow: var(--px) var(--px) 0 var(--ink);

  &.active {
    background: var(--yellow);
    transform: translate(2px, 2px);
    box-shadow: 0 0 0 var(--ink);
  }

  &:hover:not(.active) {
    background: var(--cream-2);
  }
}

.action-row {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
</style>
