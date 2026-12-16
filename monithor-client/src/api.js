import { notifyError } from './notify'

// Small fetch wrapper (replaces vue-resource). Rejects and shows an error on non-2xx responses.
async function request (method, url, body) {
  const options = { method, headers: {} }
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(body)
  }
  let response
  try {
    response = await fetch(url, options)
  } catch (e) {
    notifyError(e.message)
    throw e
  }
  if (!response.ok) {
    notifyError(response.statusText, response.status)
    throw new Error(response.status + ' ' + response.statusText)
  }
  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export default {
  get: (url) => request('GET', url),
  post: (url, body) => request('POST', url, body),
  delete: (url) => request('DELETE', url)
}
