<script setup lang="ts"></script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
  >
    <Avatar
      icon="pi pi-user"
      shape="circle"
      class="!w-28 !h-28 bg-gray-100 text-gray-400 text-4xl flex items-center justify-center mb-4"
    />

    <h2 class="text-2xl font-bold text-gray-900 mb-1">John Doe</h2>

    <div class="flex flex-col gap-1 text-sm text-gray-500 mb-6">
      <span class="flex items-center justify-center gap-1">
        <i class="pi pi-map-marker text-xs"></i> Gdańsk, Poland
      </span>
      <span class="flex items-center justify-center gap-1">
        <i class="pi pi-calendar text-xs"></i> Born: May 15, 1995
      </span>
      <span class="flex items-center justify-center gap-1">
        <i class="pi pi-envelope text-xs"></i> john.doe@example.com
      </span>
    </div>

    <div class="w-full flex flex-col gap-3">
      <Button
        label="Edit personal information"
        icon="pi pi-pencil"
        class="w-full text-sm"
        outlined
      />
      <Button
        label="Personal documents"
        icon="pi pi-file"
        class="w-full text-sm"
        severity="secondary"
        outlined
      />
    </div>
  </div>
</template>
