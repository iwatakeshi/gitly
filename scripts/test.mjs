import { spawn } from 'node:child_process'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const register = fileURLToPath(new URL('./register.mjs', import.meta.url))

async function specFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await specFiles(full)))
    } else if (entry.name.endsWith('.spec.ts')) {
      files.push(full)
    }
  }
  return files
}

const files = await specFiles(path.join(root, 'src', 'utils', '__test__'))
await mkdir(path.join(root, 'coverage'), { recursive: true })

const child = spawn(
  process.execPath,
  [
    '--import',
    register,
    '--test',
    '--experimental-test-coverage',
    '--test-coverage-exclude=src/utils/__test__/**',
    '--test-coverage-exclude=scripts/**',
    '--test-reporter=spec',
    '--test-reporter-destination=stdout',
    '--test-reporter=lcov',
    '--test-reporter-destination=coverage/lcov.info',
    ...files,
  ],
  { cwd: root, stdio: 'inherit' }
)

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }
  process.exit(code ?? 1)
})
