<template>
  <NuxtLink
    v-if="!isButton"
    :href="href || ''"
    :class="['cta-button', `cta-button--${buttonType}`]"
  >
    <slot />
  </NuxtLink>

  <button v-else :class="['cta-button', `cta-button--${buttonType}`]">
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    buttonType?: "primary" | "secondary" | "purple";
    isButton?: boolean;
    href?: string;
  }>(),
  {
    buttonType: "primary",
    isButton: true,
    href: "",
  },
);
</script>

<style lang="scss" scoped>
.cta-button {
  padding: 16px 24px 16px 32px;
  background-color: #4963ff;
  border: 1px solid black;
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(6px);
  }
}

.cta-button--primary {
  background-color: #4963ff;
  box-shadow:
    0 6px 0 #2535cc,
    0 8px 6px rgba(0, 0, 0, 0.4);

  &:hover {
    background-color: #4963ff;
    box-shadow:
      0 0 0 #2535cc,
      0 2px 4px rgba(0, 0, 0, 0.3),
      inset 0 3px 6px rgba(0, 0, 0, 0.25);
  }
}

.cta-button--secondary {
  background-color: #7169d3;
  box-shadow:
    0 6px 0 #40369f,
    0 8px 6px rgba(0, 0, 0, 0.4);

  &:hover {
    background-color: #7169d3;
    box-shadow:
      0 0 0 #40369f,
      0 2px 4px rgba(0, 0, 0, 0.3),
      inset 0 3px 6px rgba(0, 0, 0, 0.25);
  }
}

.cta-button--purple {
  background-color: #b4549c;
  box-shadow:
    0 6px 0 #7a2268,
    0 8px 6px rgba(0, 0, 0, 0.4);

  &:hover {
    background-color: #b4549c;
    box-shadow:
      0 0 0 #7a2268,
      0 2px 4px rgba(0, 0, 0, 0.3),
      inset 0 3px 6px rgba(0, 0, 0, 0.25);
  }
}
</style>
