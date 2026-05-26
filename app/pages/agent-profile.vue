<script setup lang="ts">
import ManageItineraries from "~/components/agent-profile/ManageItineraries.vue";
import ManageUsers from "~/components/agent-profile/ManageUsers.vue";
import Footer from "~/components/Footer.vue";
import Navbar from "~/components/Navbar.vue";
import UserDetails from "~/components/profile/UserDetails.vue";
import CreateUserPanel from "~/components/agent-profile/CreateUserPanel.vue";
import { useFetchProfile } from "~/composables/useFetchProfile";

const { profileData, status, profileRefresh } = useFetchProfile();
const isProfileModalOpen = ref<boolean>(false);

watch(
  [status, profileData],
  ([newStatus, newData]) => {
    if (newStatus === "success" && !newData) {
      isProfileModalOpen.value = true;
    } else if (newData) {
      isProfileModalOpen.value = false;
    }
  },
  { immediate: true },
);
const isCreateUserVisible = ref<boolean>(false);
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-50 font-sans">
    <Navbar />

    <main class="flex-grow max-w-7xl w-full mx-auto py-10 px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <div class="md:col-span-1 sticky top-24">
          <UserDetails />
        </div>

        <div class="md:col-span-3 flex flex-col gap-8">
          <ManageUsers @open-create-user="isCreateUserVisible = true" />
          <ManageItineraries />
        </div>
      </div>
    </main>

    <CreateUserPanel
      v-if="isCreateUserVisible"
      @close="isCreateUserVisible = false"
    />

    <CompleteProfileModal
      v-if="isProfileModalOpen"
      @saved="profileRefresh"
      @close="isProfileModalOpen = false"
    />

    <Footer />
  </div>
</template>
