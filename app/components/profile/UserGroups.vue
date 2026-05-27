<script setup lang="ts">
import { ref } from "vue";
import { useFetchUserGroups } from "~/composables/useFetchUserGroups";

const { groups, loading } = useFetchUserGroups();

const selectedGroup = ref<any | null>(null);

const openModal = (group: any) => {
  selectedGroup.value = group;
};

const closeModal = () => {
  selectedGroup.value = null;
};

const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative"
  >
    <h3 class="text-lg font-bold text-gray-900 mb-4">Your Groups</h3>

    <div v-if="loading" class="flex justify-center items-center h-32">
      <i class="pi pi-spin pi-spinner text-3xl text-gray-300"></i>
    </div>

    <div
      v-else
      class="flex gap-4 overflow-x-auto custom-scrollbar-horizontal pb-2 h-36 items-start"
    >
      <div
        v-for="group in groups"
        :key="group.id"
        @click="openModal(group)"
        class="border border-gray-100 bg-gray-50 hover:shadow-md hover:border-primary-200 rounded-xl p-5 flex flex-col justify-between cursor-pointer transition-all h-32 group-card relative overflow-hidden min-w-[280px] max-w-[280px] shrink-0"
      >
        <div>
          <div class="flex items-center gap-2 mb-1">
            <i class="pi pi-users text-primary-500"></i>
            <h4 class="font-bold text-gray-900 truncate pr-2">
              {{ group.name }}
            </h4>
          </div>
          <p
            v-if="group.description"
            class="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed"
          >
            {{ group.description }}
          </p>
          <p v-else class="text-xs text-gray-400 italic mt-1">No description</p>
        </div>

        <div
          class="text-xs text-gray-400 font-medium flex justify-between items-center"
        >
          <span>Joined: {{ formatDate(group.created_at) }}</span>
          <div class="flex items-center gap-2">
            <span class="text-primary-600 font-bold"
              >{{ group.members?.length || 0 }} members</span
            >
            <i
              class="pi pi-chevron-right text-[10px] opacity-0 transition-opacity group-hover:opacity-100 text-primary-500"
            ></i>
          </div>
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
          class="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-100 cursor-default"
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
.group-card:hover .pi-chevron-right {
  opacity: 1;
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

.custom-scrollbar-horizontal::-webkit-scrollbar {
  height: 6px;
}
.custom-scrollbar-horizontal::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar-horizontal::-webkit-scrollbar-thumb {
  background-color: #e5e7eb;
  border-radius: 10px;
}
.custom-scrollbar-horizontal::-webkit-scrollbar-thumb:hover {
  background-color: #d1d5db;
}
</style>
