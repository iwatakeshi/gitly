import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import exists from '../exists'
import gitly from '../gitly'

const here = import.meta.dirname
const rm = (target: string) =>
  rmSync(target, { recursive: true, force: true })

describe('gitly', () => {
  const destination = join(here, 'output', 'gitly')
  const options = {
    temp: join(here, 'output', 'gitly'),
  }

  beforeEach(() => {
    rm(join(here, 'output', 'gitly'))
  })
  afterEach(() => {
    rm(destination)
  })

  it('should clone the repository using axios', async () => {
    const result = await gitly('lukeed/gittar', destination, options)
    assert.equal(await exists(result[0]), true)
    assert.equal(await exists(result[1]), true)
  })

  it('should clone the repository using git', async () => {
    const result = await gitly('lukeed/gittar', destination, {
      ...options,
      backend: 'git',
    })
    assert.equal(await exists(result[0]), true)
    assert.equal(await exists(result[1]), true)
  })
})
