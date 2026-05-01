<script setup>
import styles from '../styles/modules/TodoItem.module.scss'

defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle-task', 'remove-task'])
</script>

<template>
  <li :class="styles.todoItem">
    <input
        :class="styles.checkbox"
        type="checkbox"
        :checked="task.completed"
        @change="emit('toggle-task', task.id)"
    />

    <RouterLink
        :class="styles.label"
        :to="`/tasks/${task.id}`"
    >
      {{ task.title }}
    </RouterLink>

    <button
        :class="styles.deleteButton"
        type="button"
        @click="emit('remove-task', task.id)"
    >
      ✕
    </button>
  </li>
</template>