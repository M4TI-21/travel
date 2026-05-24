<template>
  <footer class="bg-gray-900 text-gray-300 py-12 px-6">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div class="flex gap-3 items-center">
          <img draggable="false" src="/logo.png" class="h-12 select-none" />
          <h3 class="text-2xl font-bold text-white flex items-center gap-2">
            Gdańsk Travel
          </h3>
        </div>

        <p class="text-sm text-gray-400">
          Discover the most beautiful corners of the world with us. We guarantee
          unforgettable experiences and the highest standard of service.
        </p>
      </div>

      <div>
        <h4 class="text-lg font-semibold text-white mb-4">Quick Access</h4>
        <ul class="flex flex-col gap-2 text-sm">
          <li>
            <a href="#" class="hover:text-primary transition-colors"
              >Homepage</a
            >
          </li>
          <li>
            <a href="#" class="hover:text-primary transition-colors"
              >All Trips</a
            >
          </li>
          <li>
            <a href="#" class="hover:text-primary transition-colors"
              >Last Minute Offers</a
            >
          </li>
          <li>
            <a href="#" class="hover:text-primary transition-colors"
              >About Us</a
            >
          </li>
        </ul>
      </div>

      <div>
        <h4 class="text-lg font-semibold text-white mb-4">
          Contact & Assistance
        </h4>
        <ul class="flex flex-col gap-2 text-sm mb-4">
          <li><i class="pi pi-phone mr-2"></i> +48 123 456 789</li>
          <li><i class="pi pi-envelope mr-2"></i> gdansktravel@info.com</li>
        </ul>
      </div>
    </div>

    <div
      class="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500"
    >
      &copy; {{ new Date().getFullYear() }} Travel Agency App. All rights
      reserved.
    </div>
  </footer>
</template>
