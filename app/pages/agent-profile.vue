<script setup lang="ts">
import ManageItineraries from "~/components/agent-profile/ManageItineraries.vue";
import ManageUsers from "~/components/agent-profile/ManageUsers.vue";
import Footer from "~/components/Footer.vue";
import Navbar from "~/components/Navbar.vue";
import UserDetails from "~/components/profile/UserDetails.vue";
import CreateUserPanel from "~/components/agent-profile/CreateUserPanel.vue";
import { useFetchProfile } from "~/composables/useFetchProfile";
import EditProfileModal from "~/components/profile/EditProfileModal.vue";
import { useFetchAllUsers } from "~/composables/useFetchAllUsers";

const { profileData, profileLoading, profileRefresh } = useFetchProfile();

const { users, loading, refresh } = useFetchAllUsers();

const handleUserCreated = async () => {
  await refresh();
};

const isEditModalOpen = ref<boolean>(false);
const isCreateUserVisible = ref<boolean>(false);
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
          <ManageUsers
            @open-create-user="isCreateUserVisible = true"
            :users="users"
            :loading="loading"
          />
          <ManageItineraries />
        </div>
      </div>
    </main>

    <EditProfileModal
      v-if="isEditModalOpen"
      :profile="profileData ?? null"
      @saved="profileRefresh"
      @close="isEditModalOpen = false"
    />

    <CreateUserPanel
      v-if="isCreateUserVisible"
      @close="isCreateUserVisible = false"
      @created="handleUserCreated"
    />

    <Footer />
  </div>
</template>
