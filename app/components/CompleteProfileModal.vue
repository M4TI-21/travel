<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  (e: "saved"): void;
  (e: "close"): void;
}>();

const supabase = useSupabaseClient();
const user = useSupabaseUser();

const name = ref<string>("");
const surname = ref<string>("");
const dateOfBirth = ref<string>("");
const city = ref<string>("");
const country = ref<string>("");
const gender = ref<string>("");

const loading = ref<boolean>(false);
const errorMessage = ref<string | null>(null);

const saveProfile = async () => {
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

  loading.value = true;

  try {
    const { error } = await supabase.from("profiles").insert({
      user_id: user.value?.id,
      name: name.value.trim(),
      surname: surname.value.trim(),
      date_of_birth: dateOfBirth.value,
      city: city.value.trim(),
      country: country.value.trim(),
      gender: gender.value,
    } as any);

    if (error) throw error;

    emit("saved");
    emit("close");
  } catch (error: any) {
    console.error(error);
    errorMessage.value = error.message || "An error occurred while saving.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div
    class="fixed inset-0 z-[100] flex justify-center items-center px-4 bg-black/60 backdrop-blur-md"
  >
    <form
      @submit.prevent="saveProfile"
      class="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
    >
      <div class="p-6 md:p-8">
        <div class="text-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">
            Complete Your Profile
          </h2>
          <p class="text-gray-500 text-sm mt-1">
            Please provide your details to continue.
          </p>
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
            <InputText v-model="city" placeholder="Gdańsk" />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-sm font-semibold text-gray-700">Country</label>
            <InputText v-model="country" placeholder="Poland" />
          </div>
        </div>

        <Button
          type="submit"
          label="Save & Continue"
          class="w-full mt-8"
          size="large"
          :loading="loading"
        />
      </div>
    </form>
  </div>
</template>
