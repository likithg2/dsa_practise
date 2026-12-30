const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const context = vm.createContext({})
for (const name of ['problems', 'learn', 'steps', 'draft']) {
  vm.runInContext(fs.readFileSync(__dirname+'/../dist/'+name+'.js','utf8'), context)
}
const {problems,recordings,concepts,draftTrace,sampleDraft} = vm.runInContext(
  '({problems,recordings,concepts,draftTrace,sampleDraft})',context)
assert.equal(new Set(problems.map(p=>p.id)).size,60)
assert.equal(recordings.length,60)
for (const [i,p] of problems.entries()) {
  assert.equal(p.topic, Math.floor(i/2)%10)
  assert.ok(concepts[p.pattern])
  for (const lang of ['java','python']) {
    const frames=recordings[i][lang]
    assert.ok(frames.length)
    const lines=p[lang].split('\n').length
    for(const [line] of frames) assert.ok(line>0 && line<=lines)
  }
}
for(const lang of ['java','python']) assert.equal(draftTrace(sampleDraft[lang],lang).result[0],8)
assert.equal(draftTrace('a = [2, 4]\na[1] += 3\nprint(a[1])','python').result[0],7)
assert.throws(()=>draftTrace('while 1:\n    i = 3','python'), /limit/)
assert.throws(()=>draftTrace('a = [3]\nprint(a[1])','python'), /outside/)
console.log('Catalog, trace references and draft checks passed.')
