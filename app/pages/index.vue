<script setup lang="ts">
import Navbar from "~/components/Navbar.vue";

const isLoginVisible = ref<boolean>(false);
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans">
    <Navbar @open-login="isLoginVisible = true" />

    <LoginPanel v-if="isLoginVisible" @close="isLoginVisible = false" />

    <main class="flex-grow">
      <Hero />
      <HomeContent />
    </main>

    <Footer />
  </div>
</template>
<style>
body {
  margin: 0;
  padding: 0;
}
</style>
