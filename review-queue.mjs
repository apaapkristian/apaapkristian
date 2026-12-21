// Check an AI-generated draft against a small catalog of approved evidence.
// The candidate outputs are fictional fixtures. No model call is needed.
import assert from 'node:assert/strict'

const catalog = new Map([
  ['crm', { text: 'Connected a messaging service to a CRM inbox.', public: true }],
  ['ops', { text: 'Flagged failed deliveries for review.', public: true }],
  ['internal', { text: 'Private project notes', public: false }]
])

function prepare(candidate) {
  const refs = candidate?.evidence
  if (!Array.isArray(refs) || !refs.length) return { state: 'missing evidence' }
  if (refs.some(id => !catalog.get(id)?.public)) return { state: 'check sources' }
  // Render from the approved statements only. Never forward generated prose.
  const summary = [...new Set(refs)].map(id => catalog.get(id).text).join(' ')
  return { state: 'awaiting human review', summary }
}

assert.equal(prepare({}).state, 'missing evidence')
assert.equal(prepare({ evidence: ['crm', 'unknown'] }).state, 'check sources')
assert.equal(prepare({ evidence: ['internal'] }).state, 'check sources')
const result = prepare({ evidence: ['crm', 'ops', 'crm'], text: 'Invented results' })
assert.equal(result.state, 'awaiting human review')
assert.equal(result.summary, catalog.get('crm').text + ' ' + catalog.get('ops').text)
console.log(result)
