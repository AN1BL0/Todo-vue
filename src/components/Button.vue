<script setup>
import styles from '../styles/modules/Button.module.scss'

defineProps({
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button
      :class="styles.button"
      :type="type"
      :disabled="disabled"
  >
    <slot />
  </button>
</template>