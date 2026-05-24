<script setup lang="ts">
const emit = defineEmits<{
  (e: "close"): void;
}>();
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex justify-center items-center px-4 bg-black/60 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <Card
      class="w-full max-w-md shadow-xl rounded-2xl overflow-hidden border border-gray-100"
    >
      <template #title>
        <div class="text-center text-2xl font-bold text-gray-800">Sign in</div>
      </template>
      <template #subtitle>
        <div class="text-center text-gray-500 mb-6">
          Access your reservations and account datails
        </div>
      </template>
      <template #content>
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2">
            <label for="email" class="text-sm font-semibold text-gray-700"
              >E-mail address</label
            >
            <InputText id="email" type="email" placeholder="jan@kowalski.pl" />
          </div>

          <div class="flex flex-col gap-2">
            <label for="password" class="text-sm font-semibold text-gray-700"
              >Password</label
            >
            <Password
              id="password"
              :feedback="false"
              toggleMask
              placeholder="••••••••"
            />
          </div>
        </div>
      </template>
      <template #footer>
        <Button label="Zaloguj się" class="w-full mt-8" size="large" />
      </template>
    </Card>
  </div>
</template>
