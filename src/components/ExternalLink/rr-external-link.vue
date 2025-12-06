<script setup lang="ts">
import { defineProps } from 'vue'

interface ExternalLinkProps {
  href: string
}

const props = defineProps<ExternalLinkProps>()
</script>

<template>
  <a v-bind:href="props.href" target="_blank" rel="noopener noreferrer" class="external-link">
    <slot></slot>
  </a>
</template>

<style scoped>
.external-link {
  color: var(--rr-color-link-dark);
}
</style>
