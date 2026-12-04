import assert from 'node:assert/strict'
import { existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { after, afterEach, beforeEach, describe, it } from 'node:test'

import download from '../download'
import extract from '../extract'

const here = import.meta.dirname
const rm = (target: string) =>
  rmSync(target, { recursive: true, force: true })

describe('utils/extract', () => {
  const destination = join(here, 'output', 'extract')
  const options = {
    temp: join(here, 'output', 'extract', '.gitcopy'),
  }

  beforeEach(() => {
    rm(join(here, 'output', 'extract', '.gitcopy'))
  })
  afterEach(() => {
    rm(destination)
  })

  after(() => {
    rm(join(here, 'output', 'extract'))
  })

  it('should extract "lukeed/gittar"', async () => {
    const path = await download('lukeed/gittar', options)
    assert.ok(path)
    assert.equal(existsSync(path), true)
  })

  it('should extract "lukeed/gittar#v0.1.1"', async () => {
    const source = await download('lukeed/gittar#v0.1.1', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "https://github.com/lukeed/gittar"', async () => {
    const source = await download('https://github.com/lukeed/gittar', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "https://github.com/lukeed/gittar#v0.1.1"', async () => {
    const source = await download(
      'https://github.com/lukeed/gittar#v0.1.1',
      options
    )
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "github.com/lukeed/gittar"', async () => {
    const source = await download('github.com/lukeed/gittar', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "github.com/lukeed/gittar#v0.1.1"', async () => {
    const source = await download('github.com/lukeed/gittar#v0.1.1', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "github:lukeed/gittar"', async () => {
    const source = await download('github:lukeed/gittar', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should extract "github:lukeed/gittar#v0.1.1"', async () => {
    const source = await download('github:lukeed/gittar#v0.1.1', options)
    const path = await extract(source, destination, options)
    assert.equal(existsSync(source), true)
    assert.ok(source)
    assert.equal(existsSync(path), true)
    assert.ok(path)
  })

  it('should error and return an empty string when extraction fails', async () => {
    const path = await extract(join(here, 'dummy'), destination, options)
    assert.equal(existsSync(path), false)
    assert.ok(!path)
  })
})
