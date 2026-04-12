export const useUserStore = defineStore("user", () => {
  const crabName = ref<string>("Janek");
  const crabColor = ref<string>("#f0000");

  return {
    crabColor,
    crabName,
  };
});
