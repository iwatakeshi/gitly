import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  GitlyDownloadError,
  GitlyErrorType,
  GitlyExtractError,
  GitlyFetchError,
  GitlyUnknownError,
} from '../error'

describe('utils/error', () => {
  describe('GitlyFetchError', () => {
    it('should return an instance', () => {
      const error = new GitlyFetchError('message')
      assert.equal(error.message, '[gitly:fetch]: message')
      assert.equal(error.code, -1)
      assert.equal(error.type, GitlyErrorType.Fetch)
    })
  })

  describe('GitlyExtractError', () => {
    it('should return an instance', () => {
      const error = new GitlyExtractError('message')
      assert.equal(error.message, '[gitly:extract]: message')
      assert.equal(error.code, -1)
      assert.equal(error.type, GitlyErrorType.Extract)
    })
  })

  describe('GitlyDownloadError', () => {
    it('should return an instance', () => {
      const error = new GitlyDownloadError('message', 402)
      assert.equal(error.message, '[gitly:download]: message')
      assert.equal(error.code, 402)
      assert.equal(error.type, GitlyErrorType.Download)
    })
  })

  describe('GitlyUnknownError', () => {
    it('should return an instance', () => {
      const error = new GitlyUnknownError('message', 402)
      assert.equal(error.message, '[gitly:unknown]: message')
      assert.equal(error.code, 402)
      assert.equal(error.type, GitlyErrorType.Unknown)
    })
  })
})
