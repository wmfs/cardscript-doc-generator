/* eslint-env mocha */

'use strict'
const path = require('path')
const generator = require('./../lib')
const fs = require('fs')
const { expect } = require('chai')

describe('Run a doc generation test', () => {
  it('should produce a readme doc', () => {
    generator({ rootDir: path.resolve(__dirname, './test-docs') })
  })

  it('lists removed and changed elements, with what to use instead', async () => {
    const dir = path.resolve(__dirname, './test-docs')
    generator({ rootDir: dir })
    await new Promise(resolve => setTimeout(resolve, 500)) // the generator writes asynchronously
    const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8')
    expect(readme).to.contain('<a name="removed-and-changed"></a>Removed and changed elements')
    expect(readme).to.contain('| `Input.Gender` | `Input.ChoiceSet` | Unused; the options belong in data | [sc-34967](https://app.shortcut.com/wmfs/story/34967) |')
    expect(readme).to.contain('[Removed and changed elements](#removed-and-changed)')
  })
})
