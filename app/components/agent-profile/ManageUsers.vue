<script setup lang="ts">
import { ref, computed } from "vue";
import type Profile from "~/models/Profile";

const emit = defineEmits<{
  (e: "openCreateUser"): void;
  (e: "openCreateGroupModal", selectedUserIds: string[]): void;
}>();

const props = defineProps<{
  users: Profile[];
  loading: boolean;
}>();

const searchQuery = ref("");
const sortAlpha = ref<boolean>(true);

const selectedUsers = ref<string[]>([]);

const toggleUserSelection = (userId: string) => {
  const index = selectedUsers.value.indexOf(userId);
  if (index === -1) {
    selectedUsers.value.push(userId);
  } else {
    selectedUsers.value.splice(index, 1);
  }
};

const handleGroupCreationClick = () => {
  emit("openCreateGroupModal", selectedUsers.value);
};

const clearSelection = () => {
  selectedUsers.value = [];
};

defineExpose({
  clearSelection,
});

const filteredUsers = computed(() => {
  let result = props.users || [];

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((user: any) => {
      const fullName = `${user.name || ""} ${user.surname || ""}`.toLowerCase();
      const email = (user.email || "").toLowerCase();
      return fullName.includes(query) || email.includes(query);
    });
  }

  return [...result].sort((a: any, b: any) => {
    const nameA = (
      `${a.name || ""} ${a.surname || ""}`.trim() ||
      a.email ||
      ""
    ).toLowerCase();
    const nameB = (
      `${b.name || ""} ${b.surname || ""}`.trim() ||
      b.email ||
      ""
    ).toLowerCase();

    if (sortAlpha.value) {
      return nameA.localeCompare(nameB);
    } else {
      return nameB.localeCompare(nameA);
    }
  });
});
</script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative"
  >
    <div
      v-if="selectedUsers.length > 0"
      class="mb-6 p-4 bg-primary-50 border border-primary-100 rounded-xl flex items-center justify-between animate-fade-in"
    >
      <div class="flex items-center gap-3">
        <span
          class="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold"
        >
          {{ selectedUsers.length }}
        </span>
        <span class="text-primary-900 font-medium">user(s) selected</span>

        <Button
          icon="pi pi-times"
          severity="secondary"
          text
          rounded
          class="!w-8 !h-8 ml-2"
          v-tooltip.top="'Clear selection'"
          @click="selectedUsers = []"
        />
      </div>

      <Button
        label="Submit group creation"
        icon="pi pi-users"
        :disabled="selectedUsers.length < 2"
        @click="handleGroupCreationClick"
      />
    </div>

    <div
      class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
    >
      <div class="w-full md:w-auto flex-grow max-w-md">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Manage Users</h3>
        <div class="flex gap-4">
          <InputText
            v-model="searchQuery"
            placeholder="Search users by name or email..."
            class="w-full"
          />
          <Button
            v-if="sortAlpha"
            icon="pi pi-sort-alpha-down"
            severity="secondary"
            text
            rounded
            v-tooltip.top="'Sort A-Z'"
            @click="sortAlpha = false"
          />
          <Button
            v-else
            icon="pi pi-sort-alpha-up"
            severity="secondary"
            text
            rounded
            v-tooltip.top="'Sort Z-A'"
            @click="sortAlpha = true"
          />
        </div>
      </div>

      <Button
        label="Create user"
        icon="pi pi-plus"
        @click="emit('openCreateUser')"
      />
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-10">
      <i class="pi pi-spin pi-spinner text-4xl text-gray-300 mb-4"></i>
      <span class="text-sm text-gray-500">Loading users...</span>
    </div>

    <div
      v-else-if="filteredUsers.length === 0"
      class="text-center py-10 text-gray-500"
    >
      No users found.
    </div>

    <div
      v-else
      class="flex flex-col gap-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar"
    >
      <div
        v-for="user in filteredUsers"
        :key="user.id"
        class="flex items-center justify-between p-4 border rounded-xl hover:shadow-sm transition-all"
        :class="
          selectedUsers.includes(user.user_id)
            ? 'bg-primary-50 border-primary-200'
            : 'bg-gray-50 border-gray-100'
        "
      >
        <div class="flex items-center gap-4">
          <Avatar
            icon="pi pi-user"
            shape="circle"
            size="large"
            :class="
              selectedUsers.includes(user.user_id)
                ? 'bg-primary-100 text-primary-600'
                : 'bg-gray-200 text-gray-500'
            "
          />
          <div class="flex flex-col">
            <span class="font-bold text-gray-900">
              <template v-if="user.name || user.surname">
                {{ user.name || "" }} {{ user.surname || "" }}
              </template>
              <template v-else-if="user.email">
                {{ user.email }}
                <span class="text-xs text-red-500 ml-2 font-normal"
                  >Profile incomplete</span
                >
              </template>
              <template v-else> New User </template>
            </span>
            <span class="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
              <i class="pi pi-map-marker text-[10px]"></i>
              {{
                user.city || user.country
                  ? `${user.city || ""}, ${user.country || ""}`.replace(
                      /^, |, $/g,
                      "",
                    )
                  : "Location not set"
              }}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <Button
            v-if="selectedUsers.includes(user.user_id)"
            icon="pi pi-check"
            severity="success"
            rounded
            v-tooltip.top="'Remove from selection'"
            @click="toggleUserSelection(user.user_id)"
          />
          <Button
            v-else
            icon="pi pi-user-plus"
            severity="secondary"
            text
            rounded
            v-tooltip.top="'Add to group'"
            @click="toggleUserSelection(user.user_id)"
          />

          <Button
            icon="pi pi-ellipsis-h"
            severity="secondary"
            text
            rounded
            v-tooltip.top="'Details'"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.2s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #e5e7eb;
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: #d1d5db;
}
</style>
