// Standalone demo. All IDs and timestamps are invented.
import assert from 'node:assert/strict'

function followUp(sent, events, now) {
  const relevant = events.filter(e =>
    e.thread === sent.thread && e.at > sent.at && e.at <= now)
  if (relevant.some(e => e.type === 'reply' && e.from === sent.to)) return 'answered'
  if (relevant.some(e => e.type === 'reminded')) return 'already reminded'
  return now >= sent.at + 2 * 86400000 ? 'remind' : 'waiting'
}

const sent = { thread: 'demo', to: 'reader@example.org', at: Date.UTC(2026, 0, 30, 8) }
const due = Date.UTC(2026, 1, 1, 8)
const reply = { thread: 'demo', type: 'reply', at: due - 1000, from: sent.to }
assert.equal(followUp(sent, [], due - 1), 'waiting')
assert.equal(followUp(sent, [reply, reply], due), 'answered')
assert.equal(followUp(sent, [{ ...reply, thread: 'other' }], due), 'remind')
assert.equal(followUp(sent, [{ ...reply, type: 'auto-reply' }], due), 'remind')
assert.equal(followUp(sent, [{ ...reply, type: 'reminded', at: due }], due), 'already reminded')
console.log('Five follow-up checks passed.')
