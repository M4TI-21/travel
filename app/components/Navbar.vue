<script setup lang="ts">
import "primeicons/primeicons.css";

const emit = defineEmits<{
  (e: "openLogin"): void;
}>();

const user = useSupabaseUser();
const supabase = useSupabaseClient();

const handleSignOut = async () => {
  await supabase.auth.signOut();

  const route = useRoute();
  if (route.path !== "/") {
    await navigateTo("/");
  }
};

const profileRoute = computed(() => {
  const role = user.value?.user_metadata?.role;
  return role === "agent" ? "/agent-profile" : "/profile";
});
</script>

<template>
  <nav
    class="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50"
  >
    <NuxtLink to="/" class="flex items-center gap-2 cursor-pointer">
      <img draggable="false" src="/logo.png" class="h-12 select-none" />
      <span class="text-xl font-semibold text-gray-800">Gdańsk Travel</span>
    </NuxtLink>

    <div class="hidden md:flex items-center gap-4">
      <InputText placeholder="Search destination..." class="w-64" />
      <Button label="Itinerary Offer" text />
      <Button label="Contact" text />

      <Button
        v-if="user"
        label="My Profile"
        text
        @click="navigateTo(profileRoute)"
      />

      <Button
        v-if="user"
        label="Sign out"
        icon="pi pi-sign-out"
        severity="secondary"
        outlined
        @click="handleSignOut"
      />

      <Button
        v-else
        label="Sign in"
        icon="pi pi-user"
        @click="emit('openLogin')"
      />
    </div>
  </nav>
</template>
