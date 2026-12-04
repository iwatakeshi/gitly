import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, describe, it } from 'node:test'

import clone from '../clone'
import exists from '../exists'

const here = import.meta.dirname
const rm = (target: string) =>
  rmSync(target, { recursive: true, force: true })

describe('utils/clone', () => {
  const options = {
    temp: join(here, 'output', 'clone'),
    backend: 'git' as const,
    throws: true,
  }
  before(() => {
    rm(join(here, 'output', 'clone'))
  })

  after(() => {
    rm(join(here, 'output', 'clone'))
  })
  it('should clone the repository', async () => {
    const result = await clone('iwatakeshi/gitly', options)
    assert.equal(await exists(result), true)
  })
})
