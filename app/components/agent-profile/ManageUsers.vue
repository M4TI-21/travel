<script setup lang="ts">
const users = ref<any[]>([{ id: 1, name: "John Doe", city: "Gdańsk" }]);

// Definiujemy emitowane zdarzenie
const emit = defineEmits<{
  (e: "openCreateUser"): void;
}>();
</script>

<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <div
      class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
    >
      <div>
        <h3 class="text-xl font-bold text-gray-900 mb-4">Manage Users</h3>
        <InputText placeholder="Search users by name..." class="w-full" />
      </div>

      <Button
        label="Create user"
        icon="pi pi-plus"
        @click="emit('openCreateUser')"
      />
    </div>

    <div class="flex flex-col gap-3">
      <div
        v-for="user in users"
        :key="user.id"
        class="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow bg-gray-50"
      >
        <div class="flex items-center gap-4">
          <Avatar
            :image="user.image"
            shape="circle"
            size="large"
            class="bg-gray-200"
          />
          <div class="flex flex-col">
            <span class="font-bold text-gray-900">{{ user.name }}</span>
            <span class="text-xs text-gray-500 flex items-center gap-1">
              <i class="pi pi-map-marker text-[10px]"></i> {{ user.city }}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <Button
            icon="pi pi-user-plus"
            severity="secondary"
            text
            rounded
            v-tooltip.top="'Add to group'"
          />
          <Button
            icon="pi pi-trash"
            severity="danger"
            text
            rounded
            v-tooltip.top="'Delete user'"
          />
        </div>
      </div>
    </div>
  </div>
</template>
