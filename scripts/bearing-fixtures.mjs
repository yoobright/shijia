// A real packed overview primitive and its independent streamed replacement.
// Each checker can apply the same geometry functions used by the viewer.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {BufferGeometry,BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute} from 'three'

const asset=file=>gunzipSync(readFileSync(new URL('../assets/'+file,import.meta.url)))
const bytes=asset('overview.glb.gz'),size=bytes.readUInt32LE(12)
export const doc=JSON.parse(bytes.toString('utf8',20,20+size))
export function read(id){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView]
  const Type={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5126:Float32Array}[a.componentType]
  const width={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],stride=v.byteStride/Type.BYTES_PER_ELEMENT||width
  const start=bytes.byteOffset+28+size+(v.byteOffset||0)+(a.byteOffset||0)
  const array=new Type(bytes.buffer,start,a.count*stride)
  return stride===width?new BufferAttribute(array,width,a.normalized):
    new InterleavedBufferAttribute(new InterleavedBuffer(array,stride),width,0,a.normalized)
}

export function overview(f){
  const g=new BufferGeometry()
  g.userData={...f.extras}
  for(const [key,sem] of Object.entries({position:'POSITION',normal:'NORMAL',tangent:'TANGENT',uv:'TEXCOORD_0',color:'COLOR_0'}))
    if(sem in f.attributes)g.setAttribute(key,read(f.attributes[sem]))
  g.setIndex(read(f.indices))
  return g
}

export function detail(f){
  assert(f.extras.chunk)
  const chunk=asset(doc.scenes[0].extras.stream.chunks[f.extras.chunk].slice(7))
  let offset=8
  for(let k=0;k<chunk.readUInt32LE(4);k++){
    const sid=chunk.readUInt32LE(offset),n=chunk.readUInt32LE(offset+4)
    const ni=chunk.readUInt32LE(offset+8),flags=chunk.readUInt32LE(offset+12)
    offset+=16
    function read(Type,count){
      const values=new Type(chunk.buffer,chunk.byteOffset+offset,count)
      offset+=Type.BYTES_PER_ELEMENT*count
      return values
    }
    const g=new BufferGeometry()
    for(const [key,w] of [['position',3],['normal',3],['uv',2],['color',4],['tangent',4]]){
      if(key==='tangent'&&!(flags&1))continue
      g.setAttribute(key,new BufferAttribute(read(key==='color'?Uint8Array:Float32Array,n*w),w,key==='color'))
    }
    g.setIndex(new BufferAttribute(read(flags&2?Uint32Array:Uint16Array,ni),1))
    if(sid===f.extras.sid)return g
    offset=(offset+3)&~3
  }
  assert.fail('missing part '+f.extras.sid)
}
