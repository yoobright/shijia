// Rebuild the streamed scene in isolation using the published texture mipmaps.
// Compare the decoded GLBs and check every generated file before removing the scratch copy.
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { buildBase } from './build-base.mjs'

const assets = fileURLToPath(new URL('../assets/', import.meta.url))
const work = mkdtempSync(join(tmpdir(), 'shijia-check-'))
try {
  for (const name of ['yingxian.glb', 'overview.glb']) {
    const glb = gunzipSync(readFileSync(join(assets, name + '.gz')))
    writeFileSync(join(work, name), glb)
  }
  const overview = join(work, 'overview.glb')
  const rebuilt = buildBase(join(work, 'yingxian.glb'), overview, work)
  assert(rebuilt.equals(readFileSync(overview)), 'Overview or stream manifest changed')
  for (const dir of ['parts', 'details', 'murals']) {
    const paths = readdirSync(join(work, 'assets', dir))
    for (const file of paths) {
      const bytes = readFileSync(join(work, 'assets', dir, file))
      assert(bytes.equals(readFileSync(join(assets, dir, file))), file)
    }
    console.log(dir, paths.length)
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
