<script setup lang="ts">
import { ref, computed } from "vue";
import { useFetchGroups } from "~/composables/useFetchGroups";

const { groups, loading, refresh } = useFetchGroups();

const searchQuery = ref("");
const selectedGroup = ref<any | null>(null);

const formatDate = (dateString: string) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const scrollToUsers = () => {
  document
    .getElementById("manage-users-section")
    ?.scrollIntoView({ behavior: "smooth" });
};

const filteredGroups = computed(() => {
  let result = groups.value || [];

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((group: any) =>
      (group.name || "").toLowerCase().includes(query),
    );
  }

  return [...result].sort((a: any, b: any) => {
    const nameA = (a.name || "").toLowerCase().trim();
    const nameB = (b.name || "").toLowerCase().trim();
    return nameA.localeCompare(nameB);
  });
});

const openModal = (group: any) => {
  selectedGroup.value = group;
};

const closeModal = () => {
  selectedGroup.value = null;
};

defineExpose({
  refreshGroups: refresh,
});
</script>

<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <h3 class="text-xl font-bold text-gray-900 mb-4">Manage Groups</h3>
    <div
      class="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6"
    >
      <InputText
        v-model="searchQuery"
        placeholder="Search groups..."
        class="w-full md:max-w-md"
      />
      <Button label="Add new group" icon="pi pi-plus" @click="scrollToUsers" />
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-12">
      <i class="pi pi-spin pi-spinner text-4xl text-gray-300 mb-4"></i>
      <span class="text-sm text-gray-500">Loading groups...</span>
    </div>

    <div
      v-else-if="filteredGroups.length === 0"
      class="border-2 border-dashed border-gray-200 rounded-xl flex flex-col justify-center items-center py-12 bg-gray-50 h-64"
    >
      <i class="pi pi-users text-4xl text-gray-300 mb-3"></i>
      <p class="text-gray-500 font-medium text-lg">No groups found</p>
      <p class="text-gray-400 text-sm mt-1">
        You haven't created any groups yet or no results match your search.
      </p>
    </div>

    <div
      v-else
      class="flex flex-col gap-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar"
    >
      <div
        v-for="group in filteredGroups"
        :key="group.id"
        @click="openModal(group)"
        class="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow bg-gray-50 cursor-pointer"
      >
        <div class="flex items-center gap-4">
          <Avatar
            icon="pi pi-users"
            shape="circle"
            size="large"
            class="bg-primary-100 text-primary-600"
          />
          <div class="flex flex-col">
            <span class="font-bold text-gray-900 text-lg">
              {{ group.name }}
            </span>
            <span class="text-sm text-gray-500 font-medium">
              {{ group.members?.length || 0 }} members
            </span>
          </div>
        </div>

        <div class="flex items-center">
          <span class="text-sm text-gray-400 font-medium">
            {{ formatDate(group.created_at) }}
          </span>
        </div>
      </div>
    </div>

    <div
      v-if="selectedGroup"
      class="fixed inset-0 z-[60] flex justify-center items-center px-4 bg-black/60 backdrop-blur-sm"
      @click.self="closeModal"
    >
      <div class="w-full max-w-2xl animate-in fade-in zoom-in duration-200">
        <Card
          class="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-100"
        >
          <template #title>
            <div class="flex justify-between items-center">
              <span class="text-2xl font-bold text-gray-800">
                {{ selectedGroup.name }}
              </span>
              <Button
                icon="pi pi-times"
                text
                rounded
                severity="secondary"
                @click="closeModal"
              />
            </div>
          </template>

          <template #content>
            <div class="flex flex-col gap-6 mt-2">
              <div v-if="selectedGroup.description" class="text-gray-600">
                <p>{{ selectedGroup.description }}</p>
              </div>

              <div>
                <h4
                  class="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3"
                >
                  Members ({{ selectedGroup.members?.length || 0 }})
                </h4>

                <div
                  v-if="selectedGroup.members?.length === 0"
                  class="text-sm text-gray-500"
                >
                  This group has no members yet.
                </div>

                <div
                  v-else
                  class="flex flex-wrap gap-3 max-h-64 overflow-y-auto custom-scrollbar pr-2"
                >
                  <div
                    v-for="member in selectedGroup.members"
                    :key="member.user_id"
                    class="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-xl min-w-[200px] flex-grow"
                  >
                    <Avatar
                      icon="pi pi-user"
                      shape="circle"
                      class="bg-gray-200 text-gray-500"
                    />
                    <div class="flex flex-col overflow-hidden">
                      <span class="text-sm font-bold text-gray-900 truncate">
                        <template v-if="member.name || member.surname">
                          {{ member.name || "" }} {{ member.surname || "" }}
                        </template>
                        <template v-else-if="member.email">
                          {{ member.email.split("@")[0] }}
                        </template>
                        <template v-else> New User </template>
                      </span>
                      <span class="text-xs text-gray-500 truncate">
                        {{ member.email || "No email" }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
