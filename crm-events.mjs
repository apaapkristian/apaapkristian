// Replay a messaging provider's delivery events without contacting a real CRM.
import assert from 'node:assert/strict'

function delivery(events) {
  const inbox = new Map()
  const seen = new Set()
  for (const event of events) {
    const { id, message, at, status } = event
    if (!id || !message || !Number.isFinite(at)) continue
    if (!['queued', 'delivered', 'failed'].includes(status) || seen.has(id)) continue
    seen.add(id)
    const last = inbox.get(message)
    if (last && (at <= last.at || (status === 'queued' && last.status !== 'queued'))) continue
    inbox.set(message, { at, status, needsReview: status === 'failed' })
  }
  return inbox
}

const failure = { id: 'e2', message: 'sms-A', at: 20, status: 'failed' }
const inbox = delivery([
  failure, failure,
  { id: 'e1', message: 'sms-A', at: 10, status: 'queued' },
  { id: 'e3', message: 'sms-B', at: 30, status: 'delivered' },
  { id: 'e4', message: 'sms-B', at: 40, status: 'queued' }
])
assert.equal(inbox.size, 2)
assert.equal(inbox.get('sms-A').needsReview, true)
assert.equal(inbox.get('sms-B').status, 'delivered')
console.table([...inbox].map(([message, state]) => ({ message, ...state })))
