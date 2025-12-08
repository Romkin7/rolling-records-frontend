<script lang="ts" setup>
export interface ButtonProps {
  variant?: 'elevated' | 'flat' | 'tonal' | 'text' | 'outlined'
  size?: 'small' | 'medium' | 'large'
  rounded?: boolean
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'error'
  disabled?: boolean
}
const props = defineProps<ButtonProps>()
</script>

<template>
  <v-btn
    :variant="props.variant || 'elevated'"
    :color="props.color || 'primary'"
    :disabled="props.disabled || false"
    :class="[
      'rr-button',
      { error: props.color === 'error' },
      { success: props.color === 'success' },
      { pill: props.rounded === true },
      { large: props.size === 'large' },
      { small: props.size === 'small' },
      { medium: props.size === 'medium' },
    ]"
  >
    <slot />
  </v-btn>
</template>

<style scoped>
.rr-button {
  /* Add any custom styles for your button here */
  display: flex;
  align-items: center;
  justify-content: center;
}

.rr-button.small {
  font: var(--rr-typography-body-2);
  padding: var(--rr-size-dimension-spacing-2) var(--rr-size-dimension-spacing-4);
}

.rr-button.medium {
  font: var(--rr-typography-body-1);
  padding: var(--rr-size-dimension-spacing-4) var(--rr-size-dimension-spacing-6);
}

.rr-button.large {
  font: var(--rr-typography-heading-title3);
  padding: var(--rr-size-dimension-spacing-6) var(--rr-size-dimension-spacing-8);
}

.rr-button.pill {
  border-radius: var(--rr-size-dimension-border-radius-rounded-pill);
}

.rr-button.pill .rr-button.success {
  background-color: var(--rr-color-semantic-success) !important;
}

.rr-button.error {
  background-color: var(--rr-color-semantic-error) !important;
}
</style>
