import { ref, watch } from 'vue'

const STORAGE_KEY = 'vue-todo-tasks'

function getInitialTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY)

    if (savedTasks) {
        return JSON.parse(savedTasks)
    }

    return [
        {
            id: 1,
            title: 'Learn Vue 3',
            completed: false,
        },
        {
            id: 2,
            title: 'Rewrite React Todo',
            completed: false,
        },
    ]
}

const tasks = ref(getInitialTasks())

watch(
    tasks,
    (newTasks) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    },
    { deep: true }
)

export function useTasks() {
    function addTask(title) {
        const trimmedTitle = title.trim()

        if (!trimmedTitle) return

        tasks.value.push({
            id: Date.now(),
            title: trimmedTitle,
            completed: false,
        })
    }

    function toggleTask(id) {
        const task = tasks.value.find((task) => task.id === id)

        if (!task) return

        task.completed = !task.completed
    }

    function removeTask(id) {
        tasks.value = tasks.value.filter((task) => task.id !== id)
    }

    function removeAllTasks() {
        tasks.value = []
    }

    function updateTask(id, newTitle) {
        const task = tasks.value.find((task) => task.id === id)

        if (!task) return

        const trimmedTitle = newTitle.trim()

        if (!trimmedTitle) return

        task.title = trimmedTitle
    }

    function getTaskById(id) {
        return tasks.value.find((task) => task.id === id)
    }

    return {
        tasks,
        addTask,
        toggleTask,
        removeTask,
        removeAllTasks,
        updateTask,
        getTaskById,
    }
}