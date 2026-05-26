<script setup lang="ts">
import { computed } from "vue";
import type Profile from "~/models/Profile";

const props = defineProps<{
  profileData: Profile | null;
  loading: boolean; // <--- DODAJEMY STAN ŁADOWANIA
}>();

const emit = defineEmits<{
  (e: "edit"): void;
}>();

const user = useSupabaseUser();

const displayName = computed(() => {
  if (!props.profileData) return "Unnamed User";
  const fullName =
    `${props.profileData.name || ""} ${props.profileData.surname || ""}`.trim();
  return fullName || "Unnamed User";
});

const displayLocation = computed(() => {
  if (!props.profileData) return "Location not set";
  const parts = [props.profileData.city, props.profileData.country].filter(
    Boolean,
  );
  return parts.length > 0 ? parts.join(", ") : "Location not set";
});

const formattedDate = computed(() => {
  if (!props.profileData?.date_of_birth) return "Not set";
  return new Date(props.profileData.date_of_birth).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});
</script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center min-h-[350px] justify-center"
  >
    <div
      v-if="props.loading"
      class="flex flex-col items-center justify-center w-full h-full"
    >
      <i class="pi pi-spin pi-spinner text-4xl text-gray-300 mb-4"></i>
      <span class="text-sm text-gray-500">Loading details...</span>
    </div>

    <template v-else>
      <Avatar
        icon="pi pi-user"
        shape="circle"
        class="!w-28 !h-28 bg-gray-100 text-gray-400 text-4xl flex items-center justify-center mb-4"
      />

      <h2 class="text-2xl font-bold text-gray-900 mb-1">
        {{ displayName }}
      </h2>

      <div class="flex flex-col gap-1 text-sm text-gray-500 mb-6">
        <span class="flex items-center justify-center gap-1">
          <i class="pi pi-map-marker text-xs"></i>
          {{ displayLocation }}
        </span>
        <span class="flex items-center justify-center gap-1">
          <i class="pi pi-calendar text-xs"></i>
          Born: {{ formattedDate }}
        </span>
        <span class="flex items-center justify-center gap-1">
          <i class="pi pi-envelope text-xs"></i>
          {{ user?.email }}
        </span>
      </div>

      <div class="w-full flex flex-col gap-3 mt-auto">
        <Button
          label="Edit personal information"
          icon="pi pi-pencil"
          class="w-full text-sm"
          outlined
          @click="emit('edit')"
        />
        <Button
          label="Personal documents"
          icon="pi pi-file"
          class="w-full text-sm"
          severity="secondary"
          outlined
        />
      </div>
    </template>
  </div>
</template>
