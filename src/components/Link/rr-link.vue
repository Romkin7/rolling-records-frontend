<script setup lang="ts">
import { defineProps } from 'vue'

interface LLinkProps {
  href: string
}

const props = defineProps<LLinkProps>()
</script>

<template>
  <router-link v-bind:to="props.href" class="link">
    <slot></slot>
  </router-link>
</template>

<style scoped>
.external-link {
  color: var(--rr-color-link-medium);
}
</style>
