<script setup>
import { ref } from 'vue'
import Button from './Button.vue'
import Field from './Field.vue'
import todoStyles from '../styles/modules/Todo.module.scss'

const emit = defineEmits(['add-task'])

const title = ref('')
const error = ref('')

function handleSubmit() {
  const trimmedTitle = title.value.trim()

  if (!trimmedTitle) {
    error.value = 'Task title is required'
    return
  }

  emit('add-task', trimmedTitle)

  title.value = ''
  error.value = ''
}
</script>

<template>
  <form
      :class="todoStyles.form"
      @submit.prevent="handleSubmit"
  >
    <Field
        id="new-task"
        v-model="title"
        :class="todoStyles.field"
        label="New task"
        :error="error"
    />

    <Button type="submit">
      Add
    </Button>
  </form>
</template>