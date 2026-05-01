<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useTasks } from '../composables/useTasks'
import Button from '../components/Button.vue'
import Field from '../components/Field.vue'
import styles from '../styles/modules/TaskPage.module.scss'

const route = useRoute()
const router = useRouter()

const { getTaskById, toggleTask, removeTask, updateTask } = useTasks()

const taskId = computed(() => Number(route.params.id))

const task = computed(() => {
  return getTaskById(taskId.value)
})

const editedTitle = ref('')

watch(
    task,
    (currentTask) => {
      if (currentTask) {
        editedTitle.value = currentTask.title
      }
    },
    { immediate: true }
)

function handleUpdateTask() {
  updateTask(taskId.value, editedTitle.value)
}

function handleRemoveTask() {
  removeTask(taskId.value)
  router.push('/')
}
</script>

<template>
  <main :class="styles.taskPage">
    <RouterLink
        :class="styles.backLink"
        to="/"
    >
      ← Back to tasks
    </RouterLink>

    <template v-if="task">
      <h1 :class="styles.title">
        {{ task.title }}
      </h1>

      <p :class="styles.status">
        Status:
        <strong>
          {{ task.completed ? 'Completed' : 'Active' }}
        </strong>
      </p>

      <form
          :class="styles.form"
          @submit.prevent="handleUpdateTask"
      >
        <Field
            id="edit-task-title"
            v-model="editedTitle"
            label="Task title"
        />

        <Button type="submit">
          Save
        </Button>
      </form>

      <div :class="styles.actions">
        <Button
            type="button"
            @click="toggleTask(task.id)"
        >
          {{ task.completed ? 'Mark as active' : 'Mark as completed' }}
        </Button>

        <Button
            type="button"
            @click="handleRemoveTask"
        >
          Delete task
        </Button>
      </div>
    </template>

    <template v-else>
      <div :class="styles.notFound">
        <h1>Task not found</h1>

        <p>This task does not exist or was deleted.</p>
      </div>
    </template>
  </main>
</template>