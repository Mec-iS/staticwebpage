import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const bytes = readFileSync(new URL('../assets/js/plate.wasm',import.meta.url))
const {instance:{exports:{amplitude}}} = await WebAssembly.instantiate(bytes)
for(let step=0;step<=100;step++){
  const phase=step/100
  assert.ok(Math.abs(amplitude(phase)-Math.cos(2*Math.PI*phase))<0.0001)
}
