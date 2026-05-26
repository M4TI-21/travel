import { definePreset } from "@primevue/themes";
import Aura from "@primevue/themes/aura";

const SkyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "#f0f9ff",
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
      900: "#0c4a6e",
      950: "#082f49",
    },
  },
});
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@primevue/nuxt-module", "@nuxtjs/supabase"],
  supabase: {
    redirect: false,
  },
  primevue: {
    options: {
      theme: {
        preset: SkyPreset,
        options: {
          darkModeSelector: ".app-dark",
        },
      },
    },
  },
  app: {
    head: {
      title: "MMO Travel",
      htmlAttrs: {
        lang: "en",
      },
      link: [{ rel: "icon", type: "image/x-icon", href: "/logo.png" }],
    },
  },
});
