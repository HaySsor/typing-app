export const useUserStore = defineStore("user", () => {
  const crabName = ref<string>("");
  const crabColor = ref<string>("");
  const guestId = ref<string>("");

  const updateGuestId = () => {
    const id = localStorage.getItem("gestId");

    if (!id) {
      guestId.value = crypto.randomUUID();
      localStorage.setItem("gestId", guestId.value);
    } else {
      guestId.value = id;
    }
  };

  return {
    crabColor,
    crabName,
    guestId,
    updateGuestId,
  };
});
