// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@pinia/nuxt", "@nuxt/fonts", "@nuxt/icon", "@nuxtjs/supabase"],
  css: ["~/assets/styles/main.scss"],
  supabase: {
    redirect: false,
  },
});
