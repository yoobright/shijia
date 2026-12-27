import {Texture} from 'three'

async function decode(blob,options){
  try{return await createImageBitmap(blob,{...options,colorSpaceConversion:'none'})}
  catch{
    const image=new Image(),url=URL.createObjectURL(blob)
    try{image.src=url;await image.decode();return image}
    finally{URL.revokeObjectURL(url)}
  }
}

// For self-contained tower and sculpture GLBs. Await the returned function after parseAsync
// and before initTexture or render. Shader compilation can run during decode.
export function embeddedJPEG(loader){
  const pending=[]
  let failure
  loader.register(parser=>({
    name:'EmbeddedJPEG',
    loadTexture(index){
      const {json,textureLoader,sourceCache}=parser
      if(!textureLoader?.isImageBitmapLoader||!sourceCache)return
      const {source}=json.textures[index]
      const image=json.images?.[source]
      if(!['image/jpeg','image/png'].includes(image?.mimeType)||sourceCache[source])return
      const view=json.bufferViews?.[image.bufferView]
      if(!view||view.extensions||json.buffers[view.buffer].uri)return

      // GLTFLoader clones a cached texture, sharing its Source. Leave the
      // sampler, colour space, UV transforms and texture ownership to it.
      const texture=new Texture()
      texture.userData={...image.extras,mimeType:image.mimeType}
      sourceCache[source]=Promise.resolve(texture)
      const task=parser.getDependency('buffer',view.buffer).then(async buffer=>{
        const bytes=new Uint8Array(buffer,view.byteOffset||0,view.byteLength)
        texture.image=await decode(new Blob([bytes],{type:image.mimeType}),textureLoader.options)
        texture.needsUpdate=true
      })
      pending.push(task.catch(error=>{failure??=error}))
    }
  }))
  return async()=>{
    await Promise.all(pending)
    if(failure)throw failure
  }
}
