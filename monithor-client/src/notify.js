import { reactive } from 'vue'

// Shared status line shown in the navigation bar (replaces the old Vue 2 event bus).
export const status = reactive({ message: '', error: '' })

const timers = {}

function show (key, text) {
  status[key] = text
  clearTimeout(timers[key])
  timers[key] = setTimeout(() => { status[key] = '' }, 3000)
}

export function notify (message) {
  show('message', message)
}

export function notifyError (message, code) {
  let text = String(message || 'Error').substring(0, 50)
  if (code) {
    text = code + '.' + text
  }
  show('error', text)
}
