<script setup>
import styles from '../styles/modules/Field.module.scss'

defineProps({
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  modelValue: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  error: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

function handleInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div :class="styles.field">
    <input
        :id="id"
        :class="[styles.input, { [styles.isInvalid]: error }]"
        :type="type"
        :value="modelValue"
        placeholder=" "
        @input="handleInput"
    />

    <label
        :class="styles.label"
        :for="id"
    >
      {{ label }}
    </label>

    <span
        v-if="error"
        :class="styles.error"
    >
      {{ error }}
    </span>
  </div>
</template>