import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Backport the frame boundary from https://github.com/mrdoob/three.js/issues/35099.
// In r180 a shadow update and the NEXT camera pass have the same frame
// number. If the visible prefix of an InstancedMesh is reordered between
// them, WebGLObjects skips its buffer upload for one frame. Move the existing
// increment, without extra renders, fake frames, or disabling frustum tests.
export function instanceFrames(source){
  const tick='this.info.render.frame ++;'
  const begin='renderListStack.push( currentRenderList );'
  const project='projectObject( scene, camera, 0, _this.sortObjects );'
  const shadow='shadowMap.render( shadowsArray, scene, camera );'
  for(const marker of [tick,begin,project,shadow]){
    assert.equal(source.split(marker).length,2,'Recheck the Three.js frame boundary after upgrading: '+marker)
  }
  const pos=part=>source.indexOf(part)
  assert(pos(begin)<pos(project)&&pos(project)<pos(shadow))
  if(pos(tick)<pos(project))return source
  assert(pos(tick)<pos(shadow))
  return source.replace(tick,'').replace(begin,begin+'\n\t\t\t'+tick)
}

export const frameBoundary={
  name:'three-instance-frames',
  setup(build){
    build.onLoad({filter:/[/\\]three[/\\]build[/\\]three\.module\.js$/},({path})=>({
      contents:instanceFrames(readFileSync(path,'utf8')),loader:'js'
    }))
  }
}
