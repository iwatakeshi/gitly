import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, describe, it } from 'node:test'

import clone from '../clone'
import exists from '../exists'
import { GitlyCloneError } from '../error'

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
    const refreshed = await clone('iwatakeshi/gitly', options)
    assert.equal(refreshed, result)
    assert.equal(await exists(refreshed), true)
    const cached = await clone('iwatakeshi/gitly', {
      ...options,
      cache: true,
    })
    assert.equal(cached, result)
  })

  it('should reject an upload-pack argument', async () => {
    await assert.rejects(
      () =>
        clone('evil/--upload-pack', {
          temp: join(here, 'output', 'clone-invalid'),
          throw: true,
        }),
      GitlyCloneError
    )
  })

  it('should reject a depth that is not a number', async () => {
    await assert.rejects(
      () =>
        clone('iwatakeshi/gitly', {
          temp: join(here, 'output', 'clone-depth'),
          throw: true,
          git: { depth: '1' as unknown as number },
        }),
      (error: unknown) => {
        assert.ok(error instanceof GitlyCloneError)
        assert.match(error.message, /Invalid depth/)
        return true
      }
    )
  })

  it('should return an empty string when cloning fails', async () => {
    const result = await clone('github:doesnotexist123xyz/gitly-missing', {
      temp: join(here, 'output', 'clone-quiet'),
    })
    assert.equal(result, '')
  })

  it('should throw when cloning fails', async () => {
    await assert.rejects(
      () =>
        clone('github:doesnotexist123xyz/gitly-missing', {
          temp: join(here, 'output', 'clone-missing'),
          throw: true,
        }),
      GitlyCloneError
    )
  })
})
