<script setup lang="ts">
const emit = defineEmits<{
  (e: "close"): void;
}>();

const email = ref<string>("");
const password = ref<string>("");
const loading = ref<boolean>(false);
const errorMessage = ref<string | null>(null);

const isRegisterMode = ref<boolean>(false);

const supabase = useSupabaseClient();

const toggleMode = () => {
  isRegisterMode.value = !isRegisterMode.value;
  errorMessage.value = null;
  password.value = "";
};

const handleLogin = async () => {
  errorMessage.value = null;
  loading.value = true;

  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value,
    });

    if (error) throw error;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      emit("close");
    }
  } catch (error: any) {
    console.error(error);

    if (error.message === "Invalid login credentials") {
      errorMessage.value = "Invalid login credentials. Please try again.";
    } else {
      errorMessage.value = error.message || "An unexpected error occurred.";
    }
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  errorMessage.value = null;
  loading.value = true;

  try {
    const { data, error } = await supabase.auth.signUp({
      email: email.value.trim(),
      password: password.value,
      options: {
        data: {
          role: "client",
        },
      },
    });

    if (error) throw error;

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        user_id: data.user.id,
        name: "",
        surname: "",
        date_of_birth: null,
        city: "",
        country: "",
        gender: "",
      } as any);

      if (profileError) {
        console.error("Failed to create empty profile:", profileError);
      }

      emit("close");
      return await navigateTo("/profile", { replace: true });
    }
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
    <form
      @submit.prevent="isRegisterMode ? handleRegister() : handleLogin()"
      class="w-full max-w-md"
    >
      <Card
        class="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-100"
      >
        <template #title>
          <div class="text-center text-2xl font-bold text-gray-800">
            {{ isRegisterMode ? "Register" : "Sign in" }}
          </div>
        </template>
        <template #subtitle>
          <div class="text-center text-gray-500 mb-6">
            {{
              isRegisterMode
                ? "Create a new account to book trips"
                : "Access your reservations and account details"
            }}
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
                placeholder="jan@kowalski.pl"
                required
              />
            </div>

            <div class="flex flex-col gap-2">
              <label for="password" class="text-sm font-semibold text-gray-700">
                Password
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
            :label="isRegisterMode ? 'Register' : 'Sign in'"
            class="w-full mt-4"
            size="large"
            :loading="loading"
          />

          <div class="text-center mt-6 text-sm text-gray-600">
            <template v-if="!isRegisterMode">
              Don't have an account?
              <a
                href="#"
                @click.prevent="toggleMode"
                class="text-primary font-bold hover:underline"
              >
                Register new account
              </a>
            </template>
            <template v-else>
              Already have an account?
              <a
                href="#"
                @click.prevent="toggleMode"
                class="text-primary font-bold hover:underline"
              >
                Sign in
              </a>
            </template>
          </div>
        </template>
      </Card>
    </form>
  </div>
</template>
