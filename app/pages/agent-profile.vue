<script setup lang="ts">
import { ref } from "vue";
import ManageItineraries from "~/components/agent-profile/ManageItineraries.vue";
import ManageUsers from "~/components/agent-profile/ManageUsers.vue";
import ManageGroups from "~/components/agent-profile/ManageGroups.vue"; // DODANY IMPORT
import Footer from "~/components/Footer.vue";
import Navbar from "~/components/Navbar.vue";
import UserDetails from "~/components/profile/UserDetails.vue";
import CreateUserPanel from "~/components/agent-profile/CreateUserPanel.vue";
import CreateGroupModal from "~/components/agent-profile/CreateGroupModal.vue";
import EditProfileModal from "~/components/profile/EditProfileModal.vue";
import { useFetchProfile } from "~/composables/useFetchProfile";
import { useFetchAllUsers } from "~/composables/useFetchAllUsers";

const { profileData, profileLoading, profileRefresh } = useFetchProfile();
const { users, loading, refresh } = useFetchAllUsers();

// Referencje do komponentów dzieci
const manageUsersRef = ref<any>(null);
const manageGroupsRef = ref<any>(null); // DODANA REFERENCJA

const isEditModalOpen = ref<boolean>(false);
const isCreateUserVisible = ref<boolean>(false);
const isCreateGroupVisible = ref<boolean>(false);
const selectedIdsForGroup = ref<string[]>([]);

const handleUserCreated = async () => {
  await refresh();
};

const openGroupModal = (ids: string[]) => {
  selectedIdsForGroup.value = ids;
  isCreateGroupVisible.value = true;
};

// Funkcja odpalana po prawidłowym zapisaniu grupy w bazie
const handleGroupCreated = () => {
  isCreateGroupVisible.value = false;

  // 1. Czyścimy zaznaczenie użytkowników na zielono
  if (manageUsersRef.value) {
    manageUsersRef.value.clearSelection();
  }

  // 2. Odświeżamy tabelę grup, żeby nowa grupa od razu się pokazała!
  if (manageGroupsRef.value) {
    manageGroupsRef.value.refreshGroups();
  }
};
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
            id="manage-users-section"
            ref="manageUsersRef"
            @open-create-user="isCreateUserVisible = true"
            @open-create-group-modal="openGroupModal"
            :users="users"
            :loading="loading"
          />

          <ManageGroups ref="manageGroupsRef" />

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

    <CreateGroupModal
      v-if="isCreateGroupVisible"
      :selectedUserIds="selectedIdsForGroup"
      @close="isCreateGroupVisible = false"
      @success="handleGroupCreated"
    />

    <Footer />
  </div>
</template>
