<template>
  <div class="stage">
    <div class="tag-strip">
      <span class="dot" /> INSERT COIN <span class="dot mint" />
    </div>

    <h1 class="title">
      <span class="r">CRABBY</span>&nbsp;<span class="y">TYPER</span>
    </h1>

    <p class="subtitle">
      A pixel-crusted typing arcade. Pick your crab, pinch those keys,<br />
      and see how many words you can scuttle through before the tide turns.
    </p>

    <div class="buttons">
      <VButton variant="mint" :isButton="false" href="/typing"
        ><Icon name="pixelarticons:play" color="black" /> START GAME</VButton
      >
      <VButton variant="cream" :isButton="false" href="/stats"
        ><Icon name="pixelarticons:trophy" color="black" /> LEADERBOARD</VButton
      >
    </div>

    <div class="features">
      <PxBox
        title="60s TESTS"
        description="Classic timed sprints — 15, 30, 60, 120 seconds."
        color="yellow"
      />
      <PxBox
        title="CRAB CREW"
        description="Name your crab. Paint your crab. Race your crab."
        color="red"
      />
      <PxBox
        title="TIDE BOARD"
        description="Climb the leaderboard, one claw-click at a time."
        color="mint"
      />
    </div>

    <div class="crab-wrap">
      <img src="/logo.png" class="wobble" width="140" height="140" alt="crab" />
      <div
        class="pix-dot"
        style="top: 10px; left: -40px; background: var(--yellow-deep)"
      />
      <div class="pix-dot" style="top: 60px; right: -50px" />
      <div
        class="pix-dot"
        style="bottom: 10px; left: -20px; background: var(--mint-deep)"
      />
    </div>

    <div class="version">
      v1.0.0 · made with <span class="heart">♥</span> and 8×8 sprites
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.stage {
  padding: 48px 40px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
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
  font-size: 64px;
  line-height: 1.15;
  text-align: center;
  text-shadow:
    4px 0 0 var(--red),
    8px 4px 0 var(--ink);
  color: var(--ink);
}
.r {
  color: var(--red);
  text-shadow: 4px 0 0 var(--ink);
}
.y {
  color: var(--yellow-deep);
  text-shadow: 4px 0 0 var(--ink);
}

.subtitle {
  font-family: "VT323", monospace;
  font-size: 28px;
  color: var(--ink-soft);
  text-align: center;
  max-width: 720px;
}

.buttons {
  display: flex;
  gap: 16px;
  margin-top: 12px;

  .iconify {
    font-size: 24px;
  }
}

.features {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 12px;
}

.pxbox {
  border: var(--px) solid var(--ink);
  box-shadow: var(--px) var(--px) 0 var(--ink);
}

.feature {
  padding: 18px;
  width: 260px;

  &.yellow {
    background: var(--yellow);
    color: var(--ink);
  }
  &.red {
    background: var(--red);
    color: #fff;
  }
  &.mint {
    background: var(--mint);
    color: var(--ink);
  }
}
.feature-title {
  font-family: "Press Start 2P", monospace;
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 10px;
}
.feature-body {
  font-family: "VT323", monospace;
  font-size: 20px;
  line-height: 1.3;
}

.crab-wrap {
  position: relative;
  margin-top: 28px;
}
.wobble {
  animation: wobble 1.2s steps(2) infinite;
}
@keyframes wobble {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-6px) rotate(-3deg);
  }
}
.pix-dot {
  position: absolute;
  width: 16px;
  height: 16px;
  background: var(--red);
}

.version {
  font-family: "JetBrains Mono", monospace;
  font-size: 13px;
  color: var(--ink-soft);
  margin-top: 12px;
}
.heart {
  color: var(--red);
}
</style>
