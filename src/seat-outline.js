import {BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial} from 'three'

// The two gates are axially aligned. Before the detailed sculpture loads,
// the doorway still frames its lotus, knees and torso. Use horizontal
// sections of assets/buddha.glb (height above the dais, eight-sided apothem
// for the seat, then paired x,z coordinates in cm for the body).
// Sample the two sides separately at the bends of sleeves, knees and ears.
// The temporary shell only receives the shadows of the court and doors.
const seat=[
  [0,2.91],
  [0.24,2.873],
  [0.35,2.579],
  [0.74,2.567],
  [0.956,2.89],
  [1.065,2.89],
  [1.366,3.201],
  [1.568,3.323],
  [1.637,3.254],
  [1.815,3.423],
  [1.842,3.21]
]
const figure=[
  [1.842,0,231,132,234,251,108,244,6,227,-125,132,-222,0,-220,-130,-218,-226,-124,-248,6,-255,70,-124,222],
  [2.28,0,241,131,230,273,161,276,128,238,-134,134,-228,0,-234,-132,-226,-235,-132,-276,74,-267,158,-129,227],
  [2.56,0,224,126,214,274,140,258,-4,232,-137,128,-226,0,-232,-124,-219,-223,-133,-258,-4,-270,125,-123,210],
  [2.735,0,143,120,191,268,148,250,-18,219,-144,120,-225,0,-230,-116,-218,-202,-134,-243,-18,-260,80,-108,159],
  [2.859,0,130,93,134,189,91,258,140,206,-146,114,-225,0,-228,-110,-217,-183,-133,-239,59,-185,48,-100,21],
  [2.915,0,128,55,118,134,19,205,44,190,-157,103,-227,0,-227,-99,-220,-176,-149,-179,-60,-152,-6,-106,25],
  [3.16,0,118,64,174,95,23,155,35,189,-128,120,-229,0,-225,-109,-210,-190,-156,-168,-21,-150,32,-108,32],
  [3.57,0,118,64,174,95,23,155,35,202,-128,114,-225,0,-219,-103,-206,-201,-168,-175,-28,-150,32,-108,32],
  [4.24,0,103,79,184,102,50,147,70,223,-144,116,-211,0,-210,-111,-203,-225,-140,-185,-10,-150,60,-153,180],
  [5.08,0,66,56,48,100,9,166,-48,217,-129,87,-199,0,-206,-87,-198,-219,-124,-201,-48,-168,49,-158,181],
  [6.21,0,22,29,23,65,14,169,-59,188,-109,95,-186,0,-193,-92,-184,-193,-109,-157,-55,-114,2,-133,193],
  [6.68,0,7,54,3,118,-22,176,-101,127,-163,55,-185,0,-188,-55,-186,-128,-164,-180,-105,-169,-71,-85,-10],
  [7.2,0,-24,40,-25,101,-36,150,-84,94,-148,38,-160,0,-164,-39,-161,-92,-147,-148,-93,-100,-36,-40,-25],
  [7.693,0,6,24,0,47,-40,55,-88,46,-110,27,-118,0,-122,-23,-118,-39,-109,-51,-88,-42,-49,-25,-13],
  [7.926,0,36,35,21,53,-8,59,-48,54,-73,38,-108,0,-118,-35,-102,-45,-68,-50,-49,-45,-14,-33,19],
  [8.04,0,38,39,27,65,-2,93,-58,72,-82,41,-111,0,-118,-40,-110,-72,-81,-92,-57,-61,-5,-38,25],
  [8.55,0,60,43,36,71,3,89,-62,81,-85,50,-125,0,-136,-50,-125,-86,-87,-88,-61,-67,1,-42,35],
  [9.22,0,44,49,39,77,-2,103,-57,81,-93,47,-129,0,-138,-47,-128,-82,-94,-103,-57,-75,-3,-48,36],
  [9.9,0,7,31,6,63,-11,72,-46,55,-80,30,-99,0,-103,-28,-97,-56,-80,-64,-37,-56,-15,-29,2],
  [10.3,0,-31,6,-29,14,-30,15,-46,14,-47,6,-49,0,-50,-7,-50,-12,-45,-14,-39,-8,-34,-3,-33]
]

export function seatOutline(){
  const position=[],index=[]
  function span(a,b){
    return (position[3*a]-position[3*b])**2+(position[3*a+2]-position[3*b+2])**2
  }
  function stack(rows,sides){
    const start=position.length/3
    for(const row of rows){
      const base=position.length/3
      for(let j=0;j<sides;j++){
        if(sides===8){
          const a=(j+.5)*Math.PI/4,r=row[1]/Math.cos(Math.PI/8)
          position.push(r*Math.sin(a),row[0],r*Math.cos(a))
        }else position.push(row[j*2+1]*.01,row[0],row[j*2+2]*.01)
      }
      // The span test needs the entire new section, including the next
      // vertex. Do it after all sides of this ring have been written.
      if(base!==start){
        for(let j=0;j<sides;j++){
          const i=base+j,k=base+(j+1)%sides
          // The extremum at a shoulder can move by one column. Connect
          // the nearer pair to avoid a notch between two good sections.
          const a=i-sides,b=k-sides
          if(span(a,k)>span(b,i))index.push(a,b,i,b,k,i)
          else index.push(a,b,k,k,i,a)
        }
      }
    }
    // Separate cap vertices. Area-weighting the horizontal closures
    // into the sides produced a bright line in the north doorway.
    // Only the uppermost ring of the figure is slightly concave.
    function cap(ring,pivot,top){
      const centre=position.length/3
      for(let j=0;j<sides;j++){
        const i=3*(ring+(j+pivot)%sides)
        position.push(position[i],position[i+1],position[i+2])
      }
      for(let j=1;j<sides-1;j++){
        if(top)index.push(centre,centre+j,centre+j+1)
        else index.push(centre,centre+j+1,centre+j)
      }
    }
    const end=position.length/3-sides
    cap(start,0,false)
    cap(end,sides===12?8:0,true)
  }
  stack(seat,8)
  stack(figure,12)
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(position,3))
  g.setIndex(index)
  g.computeVertexNormals()
  const m=new MeshStandardMaterial({name:'莲座 · 远景',color:0x746759,roughness:.96,metalness:.07})
  const object=new Mesh(g,m)
  object.position.y=3.635
  object.receiveShadow=true
  object.visible=false
  return object
}
