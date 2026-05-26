<script setup lang="ts">
import { ref } from "vue";
import { useFetchProfile } from "~/composables/useFetchProfile";
import EditProfileModal from "~/components/profile/EditProfileModal.vue";
import UserGroups from "~/components/profile/UserGroups.vue";
import TravelHistory from "~/components/profile/TravelHistory.vue";
import UserDetails from "~/components/profile/UserDetails.vue";

const { profileData, profileLoading, profileRefresh } = useFetchProfile();

const isEditModalOpen = ref<boolean>(false);
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-50 font-sans">
    <Navbar />

    <main class="flex-grow max-w-7xl w-full mx-auto py-10 px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <div class="md:col-span-1 sticky top-24">
          <UserDetails
            @edit="isEditModalOpen = true"
            :profileData="profileData ?? null"
            :loading="profileLoading"
          />
        </div>

        <div class="md:col-span-3 flex flex-col gap-8">
          <TravelHistory />
          <UserGroups />
        </div>
      </div>
    </main>

    <EditProfileModal
      v-if="isEditModalOpen"
      :profile="profileData ?? null"
      @saved="profileRefresh"
      @close="isEditModalOpen = false"
    />

    <Footer />
  </div>
</template>
