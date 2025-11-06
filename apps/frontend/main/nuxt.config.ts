// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxt/ui',       // precisa vir depois das libs base (ok)
    '@nuxt/icon',    // se quiser usar <UIcon>
    '@nuxt/fonts',   // se quiser usar fontes do design system
  ],

  css: ['~/assets/css/main.css'],

  ui: {
    colorMode: true,
     // habilita dark/light mode automático
  }
})
