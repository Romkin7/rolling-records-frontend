<script setup lang="ts">
import type { Product } from '@/@types/product'
import { useCartStore } from '@/stores/cart'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProducts } from '@/router/api/getProducts.js'
import ProductCard from '@/components/ProductCard/rr-product-card.vue'

const route = useRoute()
const cartStore = useCartStore()

const loading = ref(false)
const products = ref<Product[] | null>(null)
const error = ref<Error | null>(null)

// watch the params of the route to fetch the data again
watch(() => route.params.id, fetchData, { immediate: true })

async function fetchData() {
  error.value = products.value = null
  loading.value = true

  try {
    // replace `getPost` with your data fetching util / API wrapper
    products.value = (await getProducts()).products
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    error.value = err.toString()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12" v-if="error">
        <v-alert type="error"> Virhe tuotteiden lataamisessa: {{ error.message }} </v-alert>
      </v-col>
      <v-col cols="4" v-else-if="products && products.length === 0">
        <v-alert type="info">Ei tuotteita näytettäväksi.</v-alert>
      </v-col>
      <v-col v-else v-for="product in products" :key="product._id" cols="12" sm="6" md="4" lg="3">
        <ProductCard :product="product" v-on:click="cartStore.addToCart(product)" />
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped></style>
