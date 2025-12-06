<script setup lang="ts">
import { RouterView } from 'vue-router'
import Footer from './components/Footer/rr-footer.vue'
import Navbar from './components/Navbar/rr-navbar.vue'
</script>

<template>
  <v-app>
    <v-layout style="flex-direction: column">
      <Navbar />
      <v-main><RouterView /></v-main>
      <Footer />
    </v-layout>
  </v-app>
</template>

<style scoped></style>
