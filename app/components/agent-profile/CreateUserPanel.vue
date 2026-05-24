<script setup lang="ts">
import { ref } from "vue";
import { createClient } from "@supabase/supabase-js";

const emit = defineEmits<{
  (e: "close"): void;
}>();

const email = ref<string>("");
const password = ref<string>("");
const loading = ref<boolean>(false);
const errorMessage = ref<string | null>(null);

// Pobieramy publiczne zmienne środowiskowe Nuxta
const config = useRuntimeConfig();

const handleCreateUser = async () => {
  errorMessage.value = null;
  loading.value = true;

  try {
    // TWORZYMY TYMCZASOWEGO KLIENTA: persistSession: false sprawia,
    // że rejestracja nie wyloguje obecnie zalogowanego agenta.
    const tempSupabase = createClient(
      config.public.supabase.url,
      config.public.supabase.key,
      {
        auth: {
          persistSession: false,
        },
      },
    );

    const { error } = await tempSupabase.auth.signUp({
      email: email.value.trim(),
      password: password.value,
      options: {
        data: {
          role: "client",
        },
      },
    });

    if (error) throw error;

    // Sukces! Zamykamy panel
    emit("close");
  } catch (error: any) {
    console.error(error);
    if (error.message === "User already registered") {
      errorMessage.value = "An account with this email already exists.";
    } else {
      errorMessage.value = error.message || "An unexpected error occurred.";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex justify-center items-center px-4 bg-black/60 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <form @submit.prevent="handleCreateUser" class="w-full max-w-md">
      <Card
        class="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-100"
      >
        <template #title>
          <div class="text-center text-2xl font-bold text-gray-800">
            Create new user
          </div>
        </template>
        <template #subtitle>
          <div class="text-center text-gray-500 mb-6">
            Register a new client in the database
          </div>
        </template>
        <template #content>
          <div class="flex flex-col gap-5">
            <div
              v-if="errorMessage"
              class="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm"
            >
              {{ errorMessage }}
            </div>

            <div class="flex flex-col gap-2">
              <label for="email" class="text-sm font-semibold text-gray-700">
                E-mail address
              </label>
              <InputText
                id="email"
                v-model="email"
                type="email"
                placeholder="client@example.com"
                required
              />
            </div>

            <div class="flex flex-col gap-2">
              <label for="password" class="text-sm font-semibold text-gray-700">
                Initial Password
              </label>
              <Password
                id="password"
                v-model="password"
                :feedback="false"
                toggleMask
                placeholder="••••••••"
                inputClass="w-full"
                class="w-full"
                required
              />
            </div>
          </div>
        </template>
        <template #footer>
          <Button
            type="submit"
            label="Create account"
            class="w-full mt-4"
            size="large"
            :loading="loading"
          />
        </template>
      </Card>
    </form>
  </div>
</template>
