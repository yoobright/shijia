import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import { unpack } from '../src/unpack.js'

const { fetch, DecompressionStream } = globalThis
const raw = Buffer.from('glTF' + '0123456789'.repeat(4096))
const packed = gzipSync(raw)
function load(...chunks) {
  globalThis.fetch = async () => new Response(new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(chunk)
      controller.close()
    }
  }))
  return unpack('model.glb.gz')
}

try {
  for (const decoder of [DecompressionStream, undefined]) {
    globalThis.DecompressionStream = decoder
    for (const data of [raw, packed]) {
      assert.deepEqual(Buffer.from(await load(data)), raw)
      const split = await load(data.subarray(0, 1), new Uint8Array(), data.subarray(1, 2), data.subarray(2))
      assert.deepEqual(Buffer.from(split), raw)
    }
    await assert.rejects(load(raw.subarray(0, 7)), /模型数据不完整/)
    await assert.rejects(load(packed.subarray(0, 1)), /模型数据不完整/)
    await assert.rejects(load(packed.subarray(0, 12)))
  }
  globalThis.DecompressionStream = DecompressionStream
  globalThis.fetch = async () => new Response(null, { status: 404 })
  await assert.rejects(unpack('missing'), /404/)

  // Progress tracks received bytes, not inflated geometry size. A proxy
  // may also have transparently decompressed the data before fetch().
  for (const [payload,encoded] of [[packed,false],[raw,true]]) {
    const headers={'content-length':String(packed.length)}
    if(encoded)headers['content-encoding']='gzip'
    globalThis.fetch=async()=>new Response(new ReadableStream({
      start(s){s.enqueue(payload.subarray(0,1));s.enqueue(payload.subarray(1,2));s.enqueue(payload.subarray(2));s.close()}
    }),{headers})
    const counts=[]
    const result=await unpack('tower',undefined,(n,total)=>counts.push([n,total]))
    assert.deepEqual(Buffer.from(result),raw)
    assert.deepEqual(counts,[1,2,payload.length].map(n=>[n,encoded?0:packed.length]))
  }

  const controller = new AbortController()
  globalThis.fetch = async (_, { signal }) => new Response(new ReadableStream({
    start(source) {
      source.enqueue(packed.subarray(0, 16))
      signal.addEventListener('abort', () => source.error(signal.reason))
    }
  }))
  const pending = unpack('slow', controller.signal)
  setTimeout(() => controller.abort(), 0)
  await assert.rejects(pending, { name: 'AbortError' })
  console.log('Verified gzip streams, raw bytes, fallback, truncated data, HTTP errors and cancellation')
} finally {
  Object.assign(globalThis, { fetch, DecompressionStream })
}
