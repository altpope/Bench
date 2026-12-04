<script setup lang="ts">
import { ref } from 'vue'
import MenuPage from './pages/MenuPage.vue'
import AdminPage from './pages/AdminPage.vue'

const currentPage = ref<'menu' | 'admin'>('menu')
</script>

<template>
  <div class="min-h-screen bg-base-100">
    <!-- Navigation -->
    <nav class="navbar bg-base-200 shadow-md sticky top-0 z-50">
      <div class="container mx-auto px-4 w-full">
        <div class="flex-1">
          <button class="btn btn-ghost text-xl" @click="currentPage = 'menu'">
            🍽️ Restaurant Menu
          </button>
        </div>
        <div class="flex-none">
          <button
            class="btn"
            :class="{ 'btn-primary': currentPage === 'menu', 'btn-ghost': currentPage !== 'menu' }"
            @click="currentPage = 'menu'"
          >
            Menu
          </button>
          <button
            class="btn"
            :class="{ 'btn-primary': currentPage === 'admin', 'btn-ghost': currentPage !== 'admin' }"
            @click="currentPage = 'admin'"
          >
            Admin
          </button>
        </div>
      </div>
    </nav>

    <!-- Pages -->
    <MenuPage v-if="currentPage === 'menu'" />
    <AdminPage v-else-if="currentPage === 'admin'" />
  </div>
</template>

<style scoped></style>
