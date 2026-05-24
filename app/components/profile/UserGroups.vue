<script setup lang="ts"></script>

<template>
  <div
    class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
  >
    <h3 class="text-lg font-bold text-gray-900 mb-4">Your Groups</h3>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <div
        class="border-2 border-dashed border-gray-200 hover:border-primary hover:bg-sky-50/30 rounded-xl p-6 flex flex-col justify-center items-center cursor-pointer transition-all group h-32"
      >
        <i
          class="pi pi-plus text-2xl text-gray-400 group-hover:text-primary mb-2 transition-colors"
        ></i>
        <span
          class="text-sm font-semibold text-gray-600 group-hover:text-primary transition-colors"
        >
          Create group
        </span>
      </div>
    </div>
  </div>
</template>
