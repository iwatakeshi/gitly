import assert from 'node:assert/strict'
import { join } from 'node:path'
import { describe, it } from 'node:test'

import exists from '../exists'

const here = import.meta.dirname

describe('utils/exists', () => {
  const options = {
    temp: join(here, 'fixtures'),
  }
  it('should return true when a path exists', async () => {
    const result = await exists(join(here, 'fixtures', 'test.txt'))
    assert.equal(result, true)
  })

  it('should return false when a path does not exist', async () => {
    const result = await exists(join(here, 'fixtures', 'dummy'))
    assert.equal(result, false)
  })

  it('should return true when a non absolute path exists', async () => {
    const result = await exists('iwatakeshi/test', options)
    assert.equal(result, true)
  })

  it('should return false when a non absolute path does not exists', async () => {
    const result = await exists('iwatakeshi/myrepo', options)
    assert.equal(result, false)
  })
})
