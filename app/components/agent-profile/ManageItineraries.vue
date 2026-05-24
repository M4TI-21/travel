<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <h3 class="text-xl font-bold text-gray-900 mb-4">Manage Itineraries</h3>
    <div
      class="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6"
    >
      <InputText placeholder="Search itineraries..." />
      <Button label="Add new itinerary" icon="pi pi-plus" />
    </div>

    <div
      class="border-2 border-dashed border-gray-200 rounded-xl flex flex-col justify-center items-center py-12 bg-gray-50 h-64"
    >
      <i class="pi pi-map text-4xl text-gray-300 mb-3"></i>
      <p class="text-gray-500 font-medium text-lg">No itineraries found</p>
      <p class="text-gray-400 text-sm mt-1">
        You haven't created any trips yet or no results match your search.
      </p>
    </div>
  </div>
</template>
