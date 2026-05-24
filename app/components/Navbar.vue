<script setup lang="ts">
import "primeicons/primeicons.css";

const emit = defineEmits<{
  (e: "openLogin"): void;
}>();
</script>

<template>
  <nav
    class="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50"
  >
    <div class="flex items-center gap-2 cursor-pointer">
      <img draggable="false" src="/logo.png" class="h-12 select-none" />
      <span class="text-xl font-semibold text-gray-800">Gdańsk Travel</span>
    </div>

    <div class="hidden md:flex items-center gap-4">
      <InputText placeholder="Search destination..." class="w-64" />
      <Button label="Itinerary Offer" text />
      <Button label="Contact" text />
      <Button label="Sign in" icon="pi pi-user" @click="emit('openLogin')" />
    </div>
  </nav>
</template>
