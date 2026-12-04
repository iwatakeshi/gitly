import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const relative = /^\.{1,2}\//

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      relative.test(specifier) &&
      !path.extname(specifier) &&
      context.parentURL
    ) {
      const base = fileURLToPath(new URL(specifier, context.parentURL))
      if (existsSync(`${base}.ts`)) {
        return nextResolve(`${specifier}.ts`, context)
      }
    }

    return nextResolve(specifier, context)
  },
})
