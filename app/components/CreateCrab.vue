<template>
  <div class="create-crab-box">
    <h3>Your crabby name?</h3>

    <CrabCanvas
      @click="openColor"
      :color="selectedColor"
      :width="250"
      :height="200"
      class="crab"
    />
    <span class="external-info"> click the crab to change its color </span>
    <input
      ref="inputRef"
      type="color"
      class="crab-color"
      v-model="selectedColor"
    />

    <input v-model="userName" type="text" class="name-input" />

    <div class="button-box">
      <Transition name="slide-up">
        <VButton v-if="showButton" @click="startGame"> Play </VButton>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  startGame: () => void;
}>();

const userName = ref("");
const selectedColor = ref("#F21E1F");

const inputRef = ref<HTMLInputElement>();
const showButton = computed(() => userName.value.trim().length > 0);

const openColor = () => {
  inputRef.value?.click();
};
</script>

<style lang="scss" scoped>
h3 {
  font-size: 50px;
  color: #333;
  font-family: "Pixelify Sans", sans-serif;
  text-align: center;
  margin-bottom: 20px;
}

.name-input {
  padding: 10px 15px;
  width: 300px;
  border: none;
  border-bottom: 2px solid #ccc;
  font-size: 24px;
  outline: none;
  transition: border-color 0.3s;
  background-color: transparent;
  text-align: center;
  font-family: "Pixelify Sans", sans-serif;

  &:focus {
    border-color: #007bff;
  }
}

.create-crab-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  position: relative;
  width: 100%;
}

.crab-color {
  opacity: 0;
  position: absolute;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
}
.external-info {
  font-size: 16px;
  color: #666;
}
.crab {
  cursor: pointer;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.out-in-enter-active,
.out-in-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.out-in-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}
.out-in-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.button-box {
  min-height: 62px;
}
</style>
