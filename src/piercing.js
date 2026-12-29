import {CanvasTexture,DoubleSide} from 'three'

// Eight small two-to-one panels, red for relief and green for openwork.
// Outline each cut with a raised lip. The green mask is also sampled in
// the shadow pass and clay view. No external images or per-hole triangles.
let mask
function cutwork(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  c.fillStyle='#83ff00'
  c.fillRect(0,0,512,512)
  c.lineCap=c.lineJoin='round'
  function oval(x,y,rx,ry=rx,a=0){
    c.beginPath()
    c.ellipse(x,y,rx,ry,a,0,Math.PI*2)
  }
  function cut(){
    c.strokeStyle='#d6fa00';c.lineWidth=3.6;c.stroke()
    c.fillStyle='#180000';c.fill()
  }
  function hole(...p){oval(...p);cut()}
  function arc(x,y,r,a,b,w){
    c.beginPath();c.arc(x,y,r,a,b)
    c.strokeStyle='#c8ff00';c.lineWidth=w+3;c.stroke()
    c.strokeStyle='#210000';c.lineWidth=w;c.stroke()
  }
  const pi=Math.PI
  function wheel(x,count){
    hole(x,64,7)
    for(let i=0;i<count;i++){
      const a=i*2*pi/count
      arc(x,64,40,a+.106,a+2*pi/count-.106,5)
      hole(x+24*Math.cos(a),64+24*Math.sin(a),10,4.8,a)
    }
    for(const dx of [-39,39])for(const y of [27,101])hole(x+dx,y,3.6)
  }
  function scroll(x,y,s,t){
    c.save();c.translate(x,y);c.scale(s,t)
    c.beginPath();c.moveTo(0,0)
    c.bezierCurveTo(12,-7,29,-40,58,-35)
    c.bezierCurveTo(83,-30,75,-4,61,-7)
    c.bezierCurveTo(48,-10,60,-28,64,-17)
    c.bezierCurveTo(66,-27,46,-36,32,-17)
    c.bezierCurveTo(23,-3,8,2,0,0);cut()
    hole(13,-26,10,4,-.73)
    c.restore()
  }
  for(let i=0;i<8;i++){
    c.save();c.translate(i%2*256,Math.floor(i/2)*128)
    c.strokeStyle='#56ff00';c.lineWidth=3;c.strokeRect(13,9,230,110)
    c.strokeStyle='#afff00';c.lineWidth=2.2;c.strokeRect(16,12,224,104)
    if(i===4||i===5){
      wheel(74,i===4?8:6);wheel(182,i===4?8:6)
      for(const y of [24,45,83,104])hole(128,y,4.5)
    }else if(i===3||i===6){
      for(let row=0;row<5;row++)for(let col=0;col<9-row%2;col++){
        const x=32+col*24+row%2*12,y=25+row*19.5
        if(i===6)hole(x,y,col%3===0?3.6:4.6,3.6)
        else{
          c.beginPath();c.moveTo(x-7,y);c.lineTo(x,y-6);c.lineTo(x+7,y);c.lineTo(x,y+6);c.closePath();cut()
        }
      }
    }else{
      for(const sign of [-1,1]){
        const x=128+sign*(i===0?17:7)
        for(const t of [-1,1])scroll(x,64+t*(i===2?9:4),sign,t)
        for(const y of [26,50,78,102])hole(128+98*sign,y,4.8,3.8)
        if(i===0)hole(128+sign*39,64,13,4)
        if(i===2)hole(128+sign*52,64,25,4)
        if(i===7)hole(128+sign*77,64,10,4)
      }
      for(const y of [29,49,79,99])hole(128,y,4)
      for(const sign of [-1,1]){
        hole(128+sign*86,103,7,3.3,-sign*.65)
        hole(128+sign*86,25,7,3.3,sign*.65)
      }
    }
    for(const x of [8,248])for(const y of [16,46,82,112]){
      oval(x,y,3.5);c.fillStyle='#fbff00';c.fill()
    }
    c.restore()
  }
  const map=new CanvasTexture(canvas)
  map.flipY=false
  map.anisotropy=4
  return map
}

export function ironFinish(m){
  const panel=m.userData.ironwork==='pierced'
  m.roughness=.653
  m.metalness=.45
  if(panel){
    mask??=cutwork()
    m.alphaMap=m.bumpMap=mask
    m.bumpScale=.006
    m.alphaTest=.48
  }
  m.side=DoubleSide
  m.color.setRGB(.177,.158,.143)
}
