<script setup lang="ts">
import { ref } from "vue";
import { useCreateGroup } from "~/composables/useCreateGroup";

const props = defineProps<{
  selectedUserIds: string[];
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "success"): void;
}>();

const name = ref("");
const description = ref("");

const { createGroup, loading, error } = useCreateGroup();

const handleSubmit = async () => {
  if (name.value.trim().length < 3) return;

  const isSuccess = await createGroup(
    name.value,
    description.value,
    props.selectedUserIds,
  );

  if (isSuccess) {
    emit("success");
  }
};
</script>

<template>
  <div
    class="fixed inset-0 z-[60] flex justify-center items-center px-4 bg-black/60 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <div class="w-full max-w-md animate-in fade-in zoom-in duration-200">
      <Card
        class="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-100"
      >
        <template #title>
          <div class="text-center text-2xl font-bold text-gray-800">
            Create New Group
          </div>
        </template>

        <template #subtitle>
          <div class="text-center text-gray-500 mb-2">
            You are grouping
            <span class="font-bold text-primary-600">{{
              selectedUserIds.length
            }}</span>
            users
          </div>
        </template>

        <template #content>
          <div class="flex flex-col gap-5 mt-2">
            <div
              v-if="error"
              class="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm"
            >
              {{ error }}
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="groupName"
                class="text-sm font-semibold text-gray-700"
              >
                Group Name
              </label>
              <InputText
                id="groupName"
                v-model="name"
                placeholder="e.g. Summer Trip 2024"
                class="w-full"
                autofocus
                :disabled="loading"
              />
              <small
                v-if="name.length > 0 && name.length < 3"
                class="text-red-500"
              >
                Name must be at least 3 characters long.
              </small>
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="description"
                class="text-sm font-semibold text-gray-700"
              >
                Description (optional)
              </label>
              <Textarea
                id="description"
                v-model="description"
                rows="3"
                placeholder="Describe the purpose of this group..."
                class="w-full"
                autoResize
                :disabled="loading"
              />
            </div>
          </div>
        </template>

        <template #footer>
          <div class="flex gap-3 mt-2">
            <Button
              label="Cancel"
              severity="secondary"
              text
              class="flex-1"
              :disabled="loading"
              @click="emit('close')"
            />
            <Button
              label="Create Group"
              class="flex-1"
              :disabled="name.trim().length < 3 || loading"
              :loading="loading"
              @click="handleSubmit"
            />
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>
