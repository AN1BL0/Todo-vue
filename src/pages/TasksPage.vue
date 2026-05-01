<script setup>
import { computed, ref } from 'vue'
import { useTasks } from '../composables/useTasks'
import TaskForm from '../components/TaskForm.vue'
import TaskItem from '../components/TaskItem.vue'
import Button from '../components/Button.vue'
import Field from '../components/Field.vue'
import styles from '../styles/modules/Todo.module.scss'

const {
  tasks,
  addTask,
  toggleTask,
  removeTask,
  removeAllTasks,
} = useTasks()

const searchQuery = ref('')
const currentFilter = ref('all')

const filters = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Active',
    value: 'active',
  },
  {
    label: 'Completed',
    value: 'completed',
  },
]

const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return tasks.value
      .filter((task) => {
        if (!query) return true

        return task.title.toLowerCase().includes(query)
      })
      .filter((task) => {
        if (currentFilter.value === 'active') {
          return !task.completed
        }

        if (currentFilter.value === 'completed') {
          return task.completed
        }

        return true
      })
})

const tasksCountText = computed(() => {
  return `Tasks: ${tasks.value.length}`
})

const activeTasksCount = computed(() => {
  return tasks.value.filter((task) => !task.completed).length
})

const completedTasksCount = computed(() => {
  return tasks.value.filter((task) => task.completed).length
})
</script>

<template>
  <main :class="styles.todo">
    <h1 :class="styles.title">
      To Do List
    </h1>

    <TaskForm @add-task="addTask" />

    <Field
        id="task-search"
        v-model="searchQuery"
        label="Search task"
    />

    <div class="filters">
      <button
          v-for="filter in filters"
          :key="filter.value"
          class="filter-button"
          :class="{ 'filter-button--active': currentFilter === filter.value }"
          type="button"
          @click="currentFilter = filter.value"
      >
        {{ filter.label }}
      </button>
    </div>

    <div :class="styles.info">
      <span>{{ tasksCountText }}</span>

      <span>Active: {{ activeTasksCount }}</span>

      <span>Completed: {{ completedTasksCount }}</span>

      <Button
          v-if="tasks.length > 0"
          type="button"
          @click="removeAllTasks"
      >
        Delete all
      </Button>
    </div>

    <ul
        v-if="filteredTasks.length > 0"
        :class="styles.list"
    >
      <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle-task="toggleTask"
          @remove-task="removeTask"
      />
    </ul>

    <p
        v-else-if="tasks.length === 0"
        :class="styles.emptyMessage"
    >
      No tasks yet.
    </p>

    <p
        v-else
        :class="styles.emptyMessage"
    >
      No tasks found.
    </p>
  </main>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.filter-button {
  padding: 8px 12px;
  border: var(--border);
  border-radius: var(--border-radius);
  background-color: transparent;
  cursor: pointer;
}

.filter-button--active {
  background-color: var(--color-gray-2);
}
</style>