import 'server-only'

// Vacancies, and circulars HR posts as news, come from HRMS (the ERP). The last list that
// loaded is kept in memory: it is reused for a minute, and shown when the ERP can't be reached.
const FRESH_MS = 60 * 1000
const RETRY_MS = 15 * 1000
const LIST_TIMEOUT_MS = 6 * 1000
const APPLY_TIMEOUT_MS = 60 * 1000

function erp(path, options = {}) {
  const base = (process.env.ERP_API_URL || '').replace(/\/+$/, '')
  const secret = process.env.CAREERS_API_SECRET || ''
  if (!base || !secret) throw new Error('ERP_API_URL or CAREERS_API_SECRET is not set')
  return fetch(`${base}/hr/careers${path}`, {
    ...options,
    cache: 'no-store',
    headers: { ...options.headers, 'X-Careers-Secret': secret }
  })
}

/** A list from the ERP: null until it has loaded once. maxAge asks for a newer copy than usual. */
function cachedList(path, what) {
  let rows = null
  let nextLoadAt = 0
  let triedAt = 0
  let loading = null

  async function load() {
    triedAt = Date.now()
    try {
      const res = await erp(path, { signal: AbortSignal.timeout(LIST_TIMEOUT_MS) })
      if (!res.ok) throw new Error(`ERP answered ${res.status}`)
      const body = await res.json()
      if (!Array.isArray(body.data)) throw new Error('ERP sent an unexpected answer')
      rows = body.data
      nextLoadAt = Date.now() + FRESH_MS
    } catch (error) {
      console.error(`HRMS: ${what} could not be loaded:`, error.message)
      nextLoadAt = Date.now() + RETRY_MS
    }
  }

  return async ({ maxAge = Infinity } = {}) => {
    if (Date.now() >= nextLoadAt || Date.now() - triedAt > maxAge) {
      loading ??= load().finally(() => { loading = null })
      await loading
    }
    return rows
  }
}

/** Open vacancies, or null when they have never loaded. */
export const getJobs = cachedList('/jobs', 'vacancies')

/** Circulars and notices HR posted on the website, newest first; null when they have never loaded. */
export const getHrNews = cachedList('/news', 'news')

/** One vacancy by its page address; the number at the end is what counts. */
export function findJob(list, slug) {
  const id = Number(/(\d+)$/.exec(slug)?.[1])
  return list.find(job => job.id === id) || null
}

/** What the applicant may see of one application, or null when the link is wrong. Throws when the ERP can't answer. */
export async function getApplication(key) {
  const res = await erp(`/applications/${encodeURIComponent(key)}`, { signal: AbortSignal.timeout(LIST_TIMEOUT_MS) })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`ERP answered ${res.status}`)
  return (await res.json()).data
}

/** Look up a tracking page by application ID and email. Returns { status, message, key }. */
export async function findApplication(applicationNo, email, ip) {
  const res = await erp('/applications/find', {
    method: 'POST',
    body: JSON.stringify({ application_no: applicationNo, email }),
    headers: { 'Content-Type': 'application/json', ...(ip ? { 'X-Applicant-Ip': ip } : {}) },
    signal: AbortSignal.timeout(LIST_TIMEOUT_MS)
  })
  const body = await res.json().catch(() => ({}))
  return { status: res.status, message: body.message, key: body.data?.key }
}

/** The visitor's address: set by nginx; the last X-Forwarded-For entry is the one nginx added. */
export function visitorIp(request) {
  return request.headers.get('x-real-ip')
    || request.headers.get('x-forwarded-for')?.split(',').pop().trim()
}

/** Send an application to HRMS. Returns { status, message }. */
export async function sendApplication(jobId, form, ip) {
  const res = await erp(`/jobs/${jobId}/apply`, {
    method: 'POST',
    body: form,
    headers: ip ? { 'X-Applicant-Ip': ip } : {},
    signal: AbortSignal.timeout(APPLY_TIMEOUT_MS)
  })
  const body = await res.json().catch(() => ({}))
  return { status: res.status, message: body.message }
}
