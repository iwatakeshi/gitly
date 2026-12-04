import assert from 'node:assert/strict'
import { existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, beforeEach, describe, it } from 'node:test'

import download from '../download'
import { GitlyDownloadError } from '../error'

const here = import.meta.dirname
const rm = (target: string) =>
  rmSync(target, { recursive: true, force: true })

describe('utils/download (no cache)', () => {
  const options = {
    temp: join(here, 'output', 'download'),
  }

  before(() => {
    rm(join(here, 'output', 'download'))
  })

  beforeEach(() => {
    rm(join(here, 'output', 'download'))
  })

  after(() => {
    rm(join(here, 'output', 'download'))
  })

  it('should download "lukeed/gittar"', async () => {
    const path = await download('lukeed/gittar', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
    const again = await download('lukeed/gittar', options)
    assert.equal(again, path)
    assert.equal(existsSync(again), true)
  })

  it('should download "lukeed/gittar#v0.1.1"', async () => {
    const path = await download('lukeed/gittar#v0.1.1', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "https://github.com/lukeed/gittar"', async () => {
    const path = await download('https://github.com/lukeed/gittar', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })
  it('should download "https://github.com/lukeed/gittar#v0.1.1"', async () => {
    const path = await download(
      'https://github.com/lukeed/gittar#v0.1.1',
      options
    )
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "github.com/lukeed/gittar"', async () => {
    const path = await download('github.com/lukeed/gittar', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "github.com/lukeed/gittar#v0.1.1"', async () => {
    const path = await download('github.com/lukeed/gittar#v0.1.1', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "github:lukeed/gittar"', async () => {
    const path = await download('github:lukeed/gittar', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "github:lukeed/gittar#v0.1.1"', async () => {
    const path = await download('github:lukeed/gittar#v0.1.1', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should download "gitlab:Rich-Harris/buble#v0.15.2"', async () => {
    const path = await download('gitlab:Rich-Harris/buble#v0.15.2', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should return an empty string when a repo is not found', async () => {
    assert.equal(
      await download('github:doesnotexist123xyz/gittar#v0.1.1'),
      ''
    )
  })

  it('should throw an error when a repo is not found (with options', async () => {
    await assert.rejects(
      () =>
        download('github:doesnotexist123xyz/gittar#v0.1.1', {
          throw: true,
        }),
      GitlyDownloadError
    )
  })
})

describe('utils/download (cached)', () => {
  const options = {
    temp: join(here, 'output', 'download', 'cache'),
    cache: true,
  }
  const isCached = (ms: number) => Date.now() - ms <= 15

  before(async () => {
    rm(join(here, 'output', 'download', 'cache'))
    // Predownload
    const path = await download('lukeed/gittar', { temp: options.temp })
    assert.equal(existsSync(path), true)
  })

  after(async () => {
    rm(join(here, 'output', 'download', 'cache'))
  })

  it('should return a path to the cached zipped file', async () => {
    const start = Date.now()
    const path = await download('lukeed/gittar', options)
    assert.equal(isCached(start), true)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })
})
