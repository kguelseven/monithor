import { createRouter, createWebHashHistory } from 'vue-router'
import Job from './components/Job.vue'
import Jobs from './components/Jobs.vue'
import Monitor from './components/Monitor.vue'

export default createRouter({
  history: createWebHashHistory(),
  linkActiveClass: 'active',
  routes: [
    { name: 'new_job', path: '/jobrunner', component: Job },
    { name: 'edit_job', path: '/jobrunner/:id', component: Job },
    { name: 'jobs', path: '/jobs', component: Jobs },
    { name: 'monitor', path: '/', component: Monitor }
  ]
})
