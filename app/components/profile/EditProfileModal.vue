<script setup lang="ts">
import { ref } from "vue";
import type Profile from "~/models/Profile";
import { useUpdateProfile } from "~/composables/useUpdateProfile";

const props = defineProps<{
  profile: Profile | null;
}>();

const emit = defineEmits<{
  (e: "saved"): void;
  (e: "close"): void;
}>();

const countries = ref<string[]>([]);
const loadingCountries = ref<boolean>(true);

onMounted(async () => {
  try {
    const data = await $fetch<any[]>(
      "https://restcountries.com/v3.1/all?fields=name",
    );

    countries.value = data
      .map((c) => c.name.common)
      .sort((a, b) => a.localeCompare(b));
  } catch (error) {
    console.error("Failed to fetch countries:", error);
    countries.value = ["Poland", "Germany", "United Kingdom", "United States"];
  } finally {
    loadingCountries.value = false;
  }
});

const { updateLoading, updateError, updateProfileData } = useUpdateProfile();

const name = ref<string>(props.profile?.name || "");
const surname = ref<string>(props.profile?.surname || "");
const dateOfBirth = ref<string>(props.profile?.date_of_birth || "");
const city = ref<string>(props.profile?.city || "");
const country = ref<string>(props.profile?.country || "");
const gender = ref<string>(props.profile?.gender || "");

const errorMessage = ref<string | null>(null);

const handleUpdateProfile = async () => {
  errorMessage.value = null;

  if (
    !name.value.trim() ||
    !surname.value.trim() ||
    !dateOfBirth.value ||
    !city.value.trim() ||
    !country.value.trim() ||
    !gender.value.trim()
  ) {
    errorMessage.value = "All fields are required. Please fill them out.";
    return;
  }

  // Korzystamy z composable przekazując obiekt
  const result = await updateProfileData({
    name: name.value.trim(),
    surname: surname.value.trim(),
    date_of_birth: dateOfBirth.value,
    city: city.value.trim(),
    country: country.value.trim(),
    gender: gender.value,
  });

  if (result === "success") {
    emit("saved");
    emit("close");
  } else {
    // Jeśli poszło coś nie tak, wyświetlamy błąd z composable
    errorMessage.value = updateError.value;
  }
};
</script>

<template>
  <div
    class="fixed inset-0 z-[100] flex justify-center items-center px-4 bg-black/60 backdrop-blur-md"
    @click.self="emit('close')"
  >
    <form
      @submit.prevent="handleUpdateProfile"
      class="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
    >
      <div class="p-6 md:p-8">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">
            Edit Personal Information
          </h2>
          <Button
            icon="pi pi-times"
            text
            rounded
            severity="secondary"
            @click="emit('close')"
          />
        </div>

        <div
          v-if="errorMessage"
          class="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm text-center"
        >
          {{ errorMessage }}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700"
              >First Name</label
            >
            <InputText v-model="name" placeholder="John" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700">Last Name</label>
            <InputText v-model="surname" placeholder="Doe" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700"
              >Date of Birth</label
            >
            <input
              v-model="dateOfBirth"
              type="date"
              class="w-full text-sm border border-gray-300 rounded-md outline-0 py-2 px-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700">Gender</label>
            <select
              v-model="gender"
              class="w-full text-sm border border-gray-300 rounded-md outline-0 py-2 px-3 focus:border-primary focus:ring-1 focus:ring-primary bg-white"
            >
              <option value="" disabled>Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700">City</label>
            <InputText v-model="city" placeholder="Warsaw" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700">Country</label>
            <select
              v-model="country"
              :disabled="loadingCountries"
              class="w-full text-sm border border-gray-300 rounded-md outline-0 py-2 px-3 focus:border-primary focus:ring-1 focus:ring-primary bg-white disabled:bg-gray-50 disabled:text-gray-400 transition-colors"
            >
              <option value="" disabled>
                {{
                  loadingCountries ? "Loading countries..." : "Select country"
                }}
              </option>
              <option v-for="c in countries" :key="c" :value="c">
                {{ c }}
              </option>
            </select>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-8 border-t border-gray-100 pt-4">
          <Button
            type="button"
            label="Cancel"
            severity="secondary"
            text
            @click="emit('close')"
          />
          <Button type="submit" label="Save Changes" :loading="updateLoading" />
        </div>
      </div>
    </form>
  </div>
</template>
