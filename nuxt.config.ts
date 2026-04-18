// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@pinia/nuxt", "@nuxt/fonts", "@nuxt/icon", "@nuxtjs/supabase"],
  css: ["~/assets/styles/main.scss"],
  supabase: {
    redirect: false,
  },
  fonts: {
    families: [
      { name: "Press Start 2P", provider: "google" },
      { name: "VT323", provider: "google" },
      { name: "JetBrains Mono", provider: "google" },
    ],
  },
});
