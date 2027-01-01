"""Check actual WebGL pixels on the first frame after an instance reorder.

Run with python3 scripts/check-instance-frames.py [--chromium /path].
No site, network or model downloads. Requires Playwright.
"""
import argparse
from pathlib import Path
import shutil
import subprocess

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
CODE = """
import * as T from 'three'
window.probe=()=>{
  const renderer=new T.WebGLRenderer({antialias:false})
  renderer.setSize(64,32)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.autoUpdate=false
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-2,2,1,-1,.1,10)
  camera.position.z=4
  const light=new T.DirectionalLight()
  light.position.set(2,3,4)
  light.castShadow=true
  light.shadow.mapSize.set(32,32)
  const box=new T.InstancedMesh(new T.BoxGeometry(.75,.75,.5),new T.MeshBasicMaterial(),2)
  box.castShadow=true
  box.count=1
  scene.add(box,light)
  const gl=renderer.getContext(),pixel=new Uint8Array(4)
  const white=x=>{
    gl.readPixels(x,16,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
    return pixel[0]>200
  }
  const frames=[]
  for(const i of [0,1,1,0,0,1]){
    const x=i?1:-1
    box.setMatrixAt(0,new T.Matrix4().makeTranslation(x,0,0))
    box.setMatrixAt(1,new T.Matrix4().makeTranslation(-x,0,0))
    box.instanceMatrix.needsUpdate=true
    box.computeBoundingSphere()
    renderer.shadowMap.needsUpdate=frames.length%2===0
    renderer.render(scene,camera)
    frames.push([white(16),white(48)])
  }
  const error=gl.getError()
  renderer.dispose()
  if(error)throw new Error('WebGL '+error)
  return frames
}
"""
BUNDLE = """
import {build} from 'esbuild'
import {frameBoundary} from './scripts/instance-frames.mjs'
const result=await build({
  stdin:{contents:await new Response(process.stdin).text(),resolveDir:process.cwd()},
  plugins:process.argv[1]==='viewer'?[frameBoundary]:[],bundle:true,minify:true,write:false
})
process.stdout.write(result.outputFiles[0].text)
"""


def render(browser, kind):
    script = subprocess.check_output(
        ["node", "--input-type=module", "-e", BUNDLE, kind], cwd=ROOT, input=CODE, text=True)
    page = browser.new_page()
    page.add_script_tag(content=script)
    result = page.evaluate("probe()")
    page.close()
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--chromium", default=shutil.which("chromium"))
    args = parser.parse_args()
    expected = [[i == 0, i == 1] for i in (0, 1, 1, 0, 0, 1)]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium,
                                     args=["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        original = render(browser, "original")
        viewer = render(browser, "viewer")
        browser.close()
    print("Mismatched frames before patch", [i+1 for i, x in enumerate(original) if x != expected[i]])
    assert viewer == expected, (viewer, expected)
    print("All six viewer frames match the camera-visible instance")
