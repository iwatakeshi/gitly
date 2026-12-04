import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import type URLInfo from '../../interfaces/url'
import parse from '../parse'

describe('utils/parse', () => {
  it('should parse "owner/repo"', () => {
    assert.deepEqual(parse('owner/repo'), {
      protocol: 'https',
      host: 'github.com',
      hostname: 'github',
      hash: '',
      href: 'https://github.com/owner/repo',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'master',
    } as URLInfo)
  })

  it('should parse "owner/repo#v1.0.0"', () => {
    assert.deepEqual(parse('owner/repo#v1.0.0'), {
      protocol: 'https',
      host: 'github.com',
      hostname: 'github',
      hash: '#v1.0.0',
      href: 'https://github.com/owner/repo#v1.0.0',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'v1.0.0',
    } as URLInfo)
  })

  it('should parse "https://host.com/owner/repo"', () => {
    assert.deepEqual(parse('https://host.com/owner/repo'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '',
      href: 'https://host.com/owner/repo',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'master',
    } as URLInfo)
  })

  it('should parse "host.com/owner/repo"', () => {
    assert.deepEqual(parse('host.com/owner/repo'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '',
      href: 'https://host.com/owner/repo',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'master',
    } as URLInfo)
  })

  it('should parse "host.com/owner/repo.git"', () => {
    assert.deepEqual(parse('host.com/owner/repo.git'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '',
      href: 'https://host.com/owner/repo',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'master',
    } as URLInfo)
  })

  it('should parse "host.com/owner/repo.git#tag"', () => {
    assert.deepEqual(parse('host.com/owner/repo.git#tag'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '#tag',
      href: 'https://host.com/owner/repo#tag',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'tag',
    } as URLInfo)
  })

  it('should parse "host.com/owner/repo#tag"', () => {
    assert.deepEqual(parse('host.com/owner/repo#tag'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '#tag',
      href: 'https://host.com/owner/repo#tag',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'tag',
    } as URLInfo)
  })

  it('should parse "host:owner/repo"', () => {
    assert.deepEqual(parse('host:owner/repo'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '',
      href: 'https://host.com/owner/repo',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'master',
    } as URLInfo)
  })
  it('should parse "host:owner/repo#tag"', () => {
    assert.deepEqual(parse('host:owner/repo#tag'), {
      protocol: 'https',
      host: 'host.com',
      hostname: 'host',
      hash: '#tag',
      href: 'https://host.com/owner/repo#tag',
      path: '/owner/repo',
      repository: 'repo',
      owner: 'owner',
      type: 'tag',
    } as URLInfo)
  })

  it('should parse "owner/repo#tag" with a different host', () => {
    assert.deepEqual(
      parse('owner/repo#tag', {
        host: 'blah.dev',
      }),
      {
        protocol: 'https',
        host: 'blah.dev',
        hostname: 'blah',
        hash: '#tag',
        href: 'https://blah.dev/owner/repo#tag',
        path: '/owner/repo',
        repository: 'repo',
        owner: 'owner',
        type: 'tag',
      } as URLInfo
    )
  })

  it('should reject a url stuffed with zeros', () => {
    assert.throws(() => parse('0'.repeat(26)), /Invalid argument/)
  })

  it('should reject a host stuffed with zeros', () => {
    assert.throws(
      () => parse('owner/repo', { host: '0'.repeat(26) }),
      /Invalid argument/
    )
  })
})
