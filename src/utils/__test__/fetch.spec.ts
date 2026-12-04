import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import type { Server } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, it } from 'node:test'

import fetch from '../fetch'

const proxyKeys = ['http_proxy', 'https_proxy', 'HTTP_PROXY', 'HTTPS_PROXY'] as const

describe('utils/fetch', () => {
  const previous = new Map(
    proxyKeys.map((key) => [key, process.env[key]] as const)
  )
  let directory = ''

  afterEach(async () => {
    for (const key of proxyKeys) {
      const value = previous.get(key)
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    if (directory) await rm(directory, { recursive: true, force: true })
  })

  async function file() {
    directory = await mkdtemp(join(tmpdir(), 'gitly-fetch-'))
    return join(directory, 'archive.tar.gz')
  }

  function clearProxy() {
    for (const key of proxyKeys) delete process.env[key]
  }

  it('follows a redirect and writes the response', async () => {
    clearProxy()
    const destination = await file()
    let port = 0
    const server = createServer((request, response) => {
      if (request.url === '/start') {
        response.writeHead(302, {
          location: `http://127.0.0.1:${port}/file`,
        })
        response.end()
        return
      }
      response.writeHead(200, { 'content-type': 'text/plain' })
      response.end('archive')
    })
    port = await listen(server)
    try {
      const path = await fetch(`http://127.0.0.1:${port}/start`, destination)
      assert.equal(await readFile(path, 'utf8'), 'archive')
    } finally {
      server.close()
    }
  })

  it('uses an explicit proxy', async () => {
    clearProxy()
    await assert.rejects(async () =>
      fetch('http://127.0.0.1:9/archive', await file(), {
        proxy: { host: '127.0.0.1', port: 1 },
      })
    )
  })

  it('reads a proxy from the environment', async () => {
    clearProxy()
    process.env.https_proxy = 'http://127.0.0.1:9'
    await assert.rejects(async () =>
      fetch('http://127.0.0.1:9/archive', await file())
    )
  })

  it('ignores a proxy url without a port', async () => {
    clearProxy()
    process.env.https_proxy = 'http://127.0.0.1'
    await assert.rejects(async () =>
      fetch('http://127.0.0.1:9/archive', await file())
    )
  })

  it('ignores a proxy url that cannot be parsed', async () => {
    clearProxy()
    process.env.https_proxy = 'http://['
    await assert.rejects(async () =>
      fetch('http://127.0.0.1:9/archive', await file())
    )
  })
})

function listen(server: Server): Promise<number> {
  server.listen(0, '127.0.0.1')
  return once(server, 'listening').then(() => {
    const address = server.address()
    if (address === null || typeof address === 'string') {
      throw new Error('Expected a TCP server')
    }
    return address.port
  })
}
