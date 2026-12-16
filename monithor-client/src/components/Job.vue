<template>
  <div class="container form-horizontal pull-left">
    <form>
      <div class="form-group">
        <label class="control-label col-sm-2" />
        <div class="col-sm-10">
          <h1 v-if="job.id">
            Edit Job
          </h1>
          <h1 v-if="!job.id">
            Add Job
          </h1>
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobName"
        >Job Name</label>
        <div
          class="col-sm-10"
          :class="{ 'has-error': showError('jobName')}"
        >
          <input
            id="formJobName"
            v-model="job.name"
            class="form-control"
            name="jobName"
            @blur="touch('jobName')"
          >
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobInterval"
        >Interval in secs</label>
        <div
          class="col-sm-2"
          :class="{ 'has-error': showError('jobInterval')}"
        >
          <input
            id="formJobInterval"
            v-model="job.intervalSecs"
            class="form-control"
            name="jobInterval"
            placeholder="300"
            @blur="touch('jobInterval')"
          >
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobUrl"
        >URL</label>
        <div
          class="col-sm-10"
          :class="{ 'has-error': showError('jobUrl')}"
        >
          <input
            id="formJobURL"
            v-model="job.url"
            class="form-control"
            name="jobUrl"
            placeholder="http://.."
            @blur="touch('jobUrl')"
          >
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobMatch"
        >Match</label>
        <div
          class="form-inline col-sm-8"
          :class="{ 'has-error': showError('jobMatch')}"
        >
          <input
            id="formJobMatch"
            v-model="job.match"
            class="form-control"
            style="width: 100%"
            name="jobMatch"
            placeholder="sbb access"
            @blur="touch('jobMatch')"
          >
        </div>
        <div class="checkbox">
          <label><input
            v-model="job.matchFailure"
            type="checkbox"
            name="matchFailure"
          >Match failure</label>
        </div>
      </div>
      <div class="form-group">
        <div class="col-sm-offset-2 col-sm-10">
          <div class="checkbox">
            <label>
              <input
                id="formJobCheckSnapshot"
                v-model="job.checkDeployment"
                type="checkbox"
                name="jobCheckDeployment"
              >Check SNAPSHOT Deployment (nightly)
            </label>
          </div>
        </div>
      </div>
      <div class="form-group">
        <div class="col-sm-offset-2 col-sm-10">
          <div class="checkbox">
            <label>
              <input
                id="formJobCheckDisables"
                v-model="job.disabled"
                type="checkbox"
                name="jobDisabled"
              >Disabled (will not be checked, will not be shown)
            </label>
          </div>
        </div>
      </div>
      <hr>
      <div class="form-group">
        <label class="control-label col-sm-2" />
        <div class="col-sm-10">
          <strong>Optional</strong>
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label  col-sm-2"
          for="formJobTags"
        >Tags</label>
        <div class="col-sm-10">
          <input
            id="formJobTags"
            v-model="tags"
            class="form-control"
            placeholder="A,B,C.."
          >
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobVersionMatch"
        >Overwrite Version</label>
        <div class="form-inline col-sm-10">
          <input
            id="formJobVersionMatch"
            v-model="job.versionMatch"
            class="form-control"
            style="width: 100%"
            name="jobVersionMatch"
            placeholder=".*?(\d+\.\d+\.\d+(-SNAPSHOT)?).*"
          >
        </div>
      </div>
      <div class="form-group">
        <label
          class="control-label col-sm-2"
          for="formJobBuildTimestampMatch"
        >Overwrite Build
          Timestamp</label>
        <div class="form-inline col-sm-10">
          <input
            id="formJobBuildTimestampMatch"
            v-model="job.buildTimestampMatch"
            class="form-control"
            style="width: 100%"
            name="jobBuildTimestampMatch"
            placeholder=".*?(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}).*"
          >
        </div>
      </div>
      <div class="form-group">
        <div class="col-sm-offset-2 col-sm-10">
          <button
            v-if="$route.params.id"
            class="btn btn-primary"
            @click.prevent="cancelJob()"
          >
            Go Back
          </button>
          <button
            class="btn btn-primary"
            :disabled="submitted && hasErrors"
            @click.prevent="saveJob()"
          >
            <span v-if="job.id">Update</span>
            <span v-else>Add</span>
          </button>
          <button
            class="btn btn-primary"
            @click.prevent="checkJob()"
          >
            <span>Check</span>
          </button>
        </div>
      </div>
    </form>
    <hr>
    <div class="form-group">
      <label class="control-label col-sm-2" />
      <div class="col-sm-10">
        <strong>Last result: {{ lastTimestampFormatted }}</strong>
      </div>
    </div>
    <div class="form-group">
      <label class="control-label col-sm-2" />
      <div class="col-sm-10" />
      <pre :class="[{success: job.lastResult}, {failure: !job.lastResult}]">{{ jobPrettyPrinted }}</pre>
    </div>
  </div>
</template>

<script>
import api from '../api'
import { notify } from '../notify'

function isUrl (value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function isBlank (value) {
  return value === undefined || value === null || String(value).trim() === ''
}

export default {
  name: 'Job',
  data () {
    return {
      job: {},
      jobPrettyPrinted: '',
      tags: '',
      touched: {},
      submitted: false
    }
  },
  computed: {
    lastTimestampFormatted () {
      return this.job.lastTimestamp ? new Date(this.job.lastTimestamp).toLocaleString() : ''
    },
    errors () {
      return {
        jobName: isBlank(this.job.name),
        jobInterval: isBlank(this.job.intervalSecs) || !/^\d+$/.test(String(this.job.intervalSecs)),
        jobUrl: isBlank(this.job.url) || !isUrl(this.job.url),
        jobMatch: isBlank(this.job.match)
      }
    },
    hasErrors () {
      return Object.values(this.errors).some(Boolean)
    }
  },
  watch: {
    '$route.params.id': {
      handler (id) {
        if (id) {
          this.loadJob(id)
        } else {
          this.initJob()
        }
      },
      immediate: true
    }
  },
  methods: {
    touch (field) {
      this.touched[field] = true
    },
    showError (field) {
      return (this.submitted || this.touched[field]) && this.errors[field]
    },
    validate () {
      this.submitted = true
      return !this.hasErrors
    },
    initJob () {
      this.job = { intervalSecs: 300, successMatch: 'sbb access' }
      this.jobPrettyPrinted = ''
      this.tags = ''
      this.touched = {}
      this.submitted = false
    },
    async checkJob () {
      if (!this.validate()) return
      try {
        const result = await api.post('/check/', this.job)
        notify('Job checked')
        if (result.id) {
          this.loadJob(result.id)
        } else {
          this.setJob(result)
        }
      } catch {
        // error already shown
      }
    },
    async saveJob () {
      if (!this.validate()) return
      this.job.tags = this.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
      try {
        const saved = await api.post('/jobs/', this.job)
        notify('Job saved')
        this.loadJob(saved.id)
      } catch {
        // error already shown
      }
    },
    async loadJob (id) {
      try {
        this.setJob(await api.get('/jobs/' + id))
      } catch {
        // error already shown
      }
    },
    setJob (job) {
      this.job = job || {}
      this.jobPrettyPrinted = JSON.stringify(this.job, null, 2)
      this.tags = this.job.tags ? this.job.tags.join(',') : ''
    },
    cancelJob () {
      if (this.$route.params.id) {
        this.$router.go(-1)
      } else {
        this.initJob()
      }
    }
  }
}
</script>
<style scoped>
  pre {
    color: white;
    font-size: 14px;
  }
  .success {
    background-color: #5cb85c;
  }
  .failure {
    background-color: #d9534f;
  }
</style>
