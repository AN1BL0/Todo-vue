import { createRouter, createWebHistory } from 'vue-router'
import TasksPage from '../pages/TasksPage.vue'
import TaskPage from '../pages/TaskPage.vue'

const routes = [
    {
        path: '/',
        component: TasksPage,
    },
    {
        path: '/tasks/:id',
        component: TaskPage,
    },
    {
        path: '/:pathMatch(.*)*',
        component: {
            template: '<div>404 Page not found</div>',
        },
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router