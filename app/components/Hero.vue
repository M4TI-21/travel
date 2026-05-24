<script setup lang="ts">
const trips = ref([
  {
    name: "French Riviera",
    description:
      "Feel the touch of luxury and relax on the most beautiful beaches in Europe.",
    image:
      "https://images.unsplash.com/photo-1643914729809-4aa59fdc4c17?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Costa Brava",
    description:
      "Discover the Spanish temperament, hidden coves, and exquisite cuisine.",
    image:
      "https://images.unsplash.com/photo-1571278103921-ca18155162e2?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Italian Dolomites",
    description:
      "Stunning views and active holidays in the heart of the mountains.",
    image:
      "https://images.unsplash.com/photo-1604766664165-668315c14b76?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]);
</script>

<template>
  <section class="w-full h-[600px] relative bg-gray-900 overflow-hidden">
    <Carousel
      :value="trips"
      :numVisible="1"
      :numScroll="1"
      :autoplayInterval="4000"
      :showIndicators="false"
      circular
      class="h-full custom-carousel"
    >
      <template #item="slotProps">
        <div class="relative w-full h-[600px]">
          <img
            :src="slotProps.data.image"
            :alt="slotProps.data.name"
            class="w-full h-full object-cover opacity-70"
          />
          <div
            class="absolute inset-0 flex flex-col justify-center items-center text-center p-6"
          >
            <h1
              class="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg mb-4"
            >
              {{ slotProps.data.name }}
            </h1>
            <p
              class="text-xl md:text-2xl text-gray-200 drop-shadow-md max-w-2xl"
            >
              {{ slotProps.data.description }}
            </p>
            <Button label="View details" size="large" class="mt-8 shadow-lg" />
          </div>
        </div>
      </template>
    </Carousel>
  </section>
</template>

<style>
.custom-carousel .p-carousel-prev,
.custom-carousel .p-carousel-next {
  background-color: transparent !important;
  border-color: transparent !important;
  color: white !important;
}

.custom-carousel .p-carousel-prev:hover,
.custom-carousel .p-carousel-next:hover {
  background-color: rgba(255, 255, 255, 0.15) !important;
}
</style>
