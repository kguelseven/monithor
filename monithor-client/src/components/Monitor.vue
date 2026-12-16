<template>
  <div id="monitor">
    <table class="status">
      <tbody>
        <tr
          v-for="(tagResult, index) in tagResults"
          :key="tagResult.tag || index"
          :class="[{success: tagResult.success}, {failure: !tagResult.success}]"
          valign="top"
        >
          <td width="10%">
            <span class="label label-tag">{{ tagResult.tag }}</span><br>
          </td>
          <td>
            <a
              v-for="job in tagResult.jobs"
              :key="job.id"
              :href="job.url"
              target="_blank"
            >
              <span
                class="jobStatus"
                :class="[{success: job.lastResult}, {failure: !job.lastResult}]"
              >
                <router-link :to="{ name: 'edit_job', params: { id: job.id }}">{{ job.name }}<br>{{ version(job) }}</router-link>
                <br>{{ ago(job.lastTimestamp) }}</span>
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from '../api'
import { notify } from '../notify'
import { timeAgo } from '../utils'

const POLL_INTERVAL_MS = 10000

export default {
  name: 'Monitor',
  data () {
    return {
      tags: [],
      tagResults: [],
      timer: null
    }
  },
  mounted () {
    this.loadTags()
  },
  beforeUnmount () {
    clearTimeout(this.timer)
    this.timer = null
  },
  methods: {
    async loadTags () {
      try {
        this.tags = await api.get('/tags/')
      } catch {
        return
      }
      this.tagResults = this.tags.map(() => ({}))
      this.loadStatus()
    },
    loadStatus () {
      this.tags.forEach(async (tag, index) => {
        try {
          this.tagResults[index] = await api.get('/tags/status/' + encodeURIComponent(tag))
          notify('Updated ' + new Date().toLocaleTimeString())
        } catch {
          // error already shown
        }
      })
      this.timer = setTimeout(() => this.loadStatus(), POLL_INTERVAL_MS)
    },
    ago (millis) {
      return timeAgo(millis)
    },
    version (job) {
      return job.lastVersion ? job.lastVersion : '(Unknown)'
    }
  }
}
</script>

<style scoped>
  #monitor {
    margin: 50px 5px 5px 5px;
    color: white;
  }
  #monitor a {
    color: white;
  }
  table.status {
    border-collapse: separate;
    border-spacing: 0em 0.5em;
    width: 100%;
  }
  td {
    padding:7px 5px 7px 5px;
    font-size:14px;
  }
  .jobStatus {
    padding: 5px;
    margin: 5px;
    border: 2px solid white;
    float:left;
    font-size:12px;
    border-radius: 6px;
  }
  .jobStatus:hover {
    border: 2px solid #424949;
  }
  .success {
    background-color: #5cb85c;
  }
  .failure {
    background-color: #d9534f;
  }
  .label-tag {
    background-color: #424949;
    font-size:14px;
  }
</style>
