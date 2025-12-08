<script setup lang="ts">
import Button from '@/components/Button/rr-button.vue'
import { useCartStore } from '@/stores/cart'
import { computed } from 'vue'
const cartStore = useCartStore()
const items = computed(() => cartStore.items)
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="8" class="text-center">
        <h1>Ostoskori</h1>
        <v-card
          v-for="item in items"
          :key="item.product._id"
          class="mb-4 d-flex align-center justify-between"
        >
          <v-img :src="item.product.cover" :alt="item.product.title" max-width="100" class="mb-2" />
          <v-card-title>{{ item.product.title }}, {{ item.product.name }}</v-card-title>
          <v-card-subtitle>Hinta: {{ item.product.unit_price }} €</v-card-subtitle>
          <v-banner-actions>
            <Button color="error" @click="cartStore.removeFromCart(item.product._id)"
              ><v-icon icon="mdi-cart-remove" /> Poista</Button
            >
          </v-banner-actions>
        </v-card>
        <v-card>
          <v-card-title>Yhteensä: {{ cartStore.getTotalPrice() }} €</v-card-title>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped></style>
