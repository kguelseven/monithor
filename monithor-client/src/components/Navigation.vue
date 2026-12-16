<template>
  <nav class="navbar-inverse navbar-fixed-top">
    <div>
      <span class="navbar-right logo"><a href="http://github.com/kguelseven/monithor"><img
        src="/static/logo.png"
        alt="github"
        title="Monithor @github"
      ></a></span>
      <form
        class="navbar-form navbar-left"
        @submit.prevent="searchJob()"
      >
        <div class="form-group">
          <button
            type="button"
            class="btn btn-default btn-ml"
            title="Monitor"
            @click="monitor()"
          >
            <span class="glyphicon glyphicon-eye-open" />
          </button>
          <button
            type="button"
            class="btn btn-default btn-ml"
            title="Add a new Job"
            @click="newJob()"
          >
            <span class="glyphicon glyphicon-plus" />
          </button>
          <input
            ref="search"
            v-model="query"
            type="text"
            class="form-control"
            placeholder="Name or Tag"
          >
          <button
            type="submit"
            class="btn btn-default"
          >
            Search
          </button>
        </div>
      </form>
      <transition name="fade">
        <span
          v-if="status.message"
          class="label label-default pull-right"
          style="font-size:14px;"
        >{{ status.message }}</span>
      </transition>
      <transition name="fade">
        <span
          v-if="status.error"
          class="label label-danger pull-right"
          style="font-size:14px;"
        >{{ status.error }}</span>
      </transition>
    </div>
  </nav>
</template>

<script>
import { status } from '../notify'

export default {
  name: 'Navigation',
  data () {
    return {
      query: '',
      status
    }
  },
  methods: {
    newJob () {
      this.$router.push({ name: 'new_job' })
    },
    searchJob () {
      this.$router.push({ name: 'jobs', query: { query: this.query } })
    },
    monitor () {
      this.$router.push({ name: 'monitor' })
    }
  }
}
</script>

<style scoped>
span.label {
  margin: 5px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity .5s
}
.fade-enter-from, .fade-leave-to {
  opacity: 0
}
.navbar-inverse {
  background-color: #424949;
}
.logo {
  margin: 0px;
  padding: 5px;
}
</style>
