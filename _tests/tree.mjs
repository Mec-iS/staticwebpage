import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = file => readFileSync(new URL('../'+file, import.meta.url))
const rows = JSON.parse(read('_data/tree.json'))
assert.equal(rows.filter(r=>r.doi).length,10)
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
for(const r of rows){
  assert.ok(r.date >= '2025-06-01')
  if(r.doi) assert.match(r.doi,/^\d{8}$/)
  else {
    assert.match(r.repo,/^(Mec-iS|tuned-org-uk|Genefold)\/[\w-]+$/)
    assert.match(r.commit,/^[a-f0-9]{10}$/)
    assert.ok(r.licence)
  }
}
const {instance:{exports:{trace}}}=await WebAssembly.instantiate(read('assets/tree/tree.wasm'))
assert.equal(trace(0,28),0xfffffff)
assert.equal(trace(25,28),0xe000000)
assert.equal(trace(28,28),0)
