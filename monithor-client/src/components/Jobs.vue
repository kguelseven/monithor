<template>
  <div class="fluid-container">
    <table class="table table-hover">
      <thead>
        <tr>
          <th>Status</th>
          <th>Name</th>
          <th>Disabled</th>
          <th>URL</th>
          <th>Tags</th>
          <th>Interval secs</th>
          <th>Version</th>
          <th>Build Timestamp</th>
          <th>Duration ms</th>
          <th>Last check</th>
          <th />
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="job in jobs"
          :key="job.id"
        >
          <td>
            <span
              class="label"
              :class="statusClass(job.lastResult)"
              style="font-size:larger"
            >{{ statusText(job.lastResult) }}</span>
          </td>
          <td>{{ job.name }}</td>
          <td>{{ job.disabled }}</td>
          <td><a :href="job.url">{{ job.url }}</a></td>
          <td>
            <template
              v-for="tag in job.tags"
              :key="tag"
            >
              <span class="label label-info">{{ tag }}</span>{{ ' ' }}
            </template>
          </td>
          <td>{{ job.intervalSecs }}</td>
          <td>{{ job.lastVersion }}</td>
          <td>{{ job.lastBuildTimestamp }}</td>
          <td>{{ job.lastDuration }}</td>
          <td>{{ job.lastTimestamp ? ago(job.lastTimestamp) : '' }}</td>
          <td class="text-nowrap">
            <button
              type="button"
              class="btn btn-default btn-sm"
              title="Edit"
              @click="editJob(job)"
            >
              <span class="glyphicon glyphicon-pencil" />
            </button>
            {{ ' ' }}
            <button
              type="button"
              class="btn btn-default btn-sm"
              title="Delete"
              @click="deleteJob(job)"
            >
              <span class="glyphicon glyphicon-trash" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from '../api'
import { timeAgo } from '../utils'

export default {
  name: 'Jobs',
  data () {
    return {
      jobs: []
    }
  },
  watch: {
    '$route.query.query': {
      handler: 'reload',
      immediate: true
    }
  },
  methods: {
    async reload () {
      const query = this.$route.query.query || ''
      try {
        this.jobs = await api.get('/jobs/?queryString=' + encodeURIComponent(query))
      } catch {
        // error already shown
      }
    },
    statusText (status) {
      if (status === true) return 'Success'
      if (status === false) return 'Failure'
      return 'Unknown'
    },
    statusClass (status) {
      if (status === true) return 'label-success'
      if (status === false) return 'label-danger'
      return 'label-default'
    },
    ago (timestamp) {
      return timeAgo(timestamp)
    },
    editJob (job) {
      this.$router.push({ name: 'edit_job', params: { id: job.id } })
    },
    async deleteJob (job) {
      if (window.confirm('Sure you want to delete the Job \'' + job.name + '\'?')) {
        try {
          await api.delete('/jobs/' + job.id)
        } catch {
          return
        }
        this.reload()
      }
    }
  }
}
</script>
