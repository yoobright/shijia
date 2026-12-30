// E4, EA1, NE1 and video at 00:16 and 01:00. Dull red earth-coloured
// returns interrupt the timbers between the gallery brackets. Carry
// height through the opaque stock's unused fourth byte. Wooden members,
// rails and the deep recess stay at 255 in both streams.
export function galleryRender(upper){
  return `
    #ifdef USE_COLOR_ALPHA
      if(${upper?'bracketWood':'seatedWood'} && vColor.a<.99){
        float rise=vColor.a*(255./250.);
        // Change phase but keep the scale on all eight sides. Continue
        // the grain-free earth around the splay and the little end lips.
        vec2 p=vLocalPoint.xz;
        vec2 compass=vec2(dot(vTowerPoint.xz,p),dot(vTowerPoint.xz,vec2(p.y,-p.x)))/dot(p,p);
        float phase=dot(vec2(3.61,-2.47),compass);
        vec2 q=vec2(p.x+.83*p.y+phase,vLocalPoint.y);
        float weather,grit,pores;
        stains(q*vec2(4.7,7.9),q*48.,q*214.,weather,grit,pores);
        float edge=rise+.076*grit+.064*pores;
        float contact=(1.-.35*smoothstep(.72,1.,edge))*(.73+.27*smoothstep(.0,.17,edge));
        float pigment=smoothstep(-.25,.28,weather+.46*grit+.24*pores+.13*rise);
        float dust=(1.-smoothstep(.045,.24,abs(edge-.16)))*smoothstep(-.21,.37,weather+.62*grit);
        // More wash remains between the feet than on the narrow strips
        // higher up. Keep the mineral surface matte even where it is red.
        vec3 earth=mix(vec3(.49,.324,.245),vec3(.42,.123,.091),
          ${upper?'.53+.45*pigment':'.66+.33*pigment'});
        earth=mix(earth,vec3(.473,.378,.281),dust*.19);
        // Two local losses of the red coat show a pale mineral layer.
        // Gallery 2 W, seen in 2013 and 2025, and gallery 4 SE in two
        // 2013 obliques. The position is in the physical bay. No decal,
        // colour from a lit photograph, or multiplication by symmetry.
        ${upper?`
        if(compass.y<-.97 && abs(vLocalPoint.y-17.211)<.059 && p.x>0.){
          float reveal=1.-smoothstep(.345,.53,abs(p.x-1.071)+.071*weather);
          float chip=reveal*(.734+.59*weather)-.52*abs(edge-.52)+.147*(p.x-1.);
          chip+=.27*weather+.89*grit+.81*pores;
          earth=mix(earth,vec3(.823,.714,.517),reveal*smoothstep(.275,.55,chip));
        }`:`
        if(min(compass.x,compass.y)>.68 && vLocalPoint.y>34. && vLocalPoint.y<35.){
          float remnant=max(1.-smoothstep(.48,.82,abs(p.x+.946)+.094*weather),
            1.-smoothstep(.16,.318,abs(p.x-.451)+.062*weather));
          float chip=remnant*(.76+.34*weather)-1.42*abs(edge-.768);
          chip+=.30*weather+.92*grit+.88*pores;
          earth=mix(earth,vec3(.871,.783,.618),remnant*smoothstep(.36,.642,chip));
        }`}
        diffuseColor=vec4(earth*${upper?'cornerColour':'vColor.rgb'}*contact*
          (1.+.32*weather+.34*grit+.39*pores),opacity);
        roughnessFactor=.964+.042*grit;
        vec3 across=cross(nonPerturbedNormal,viewMatrix[1].xyz);
        normal=normalize(nonPerturbedNormal+.11*(pores*across+grit*cross(across,nonPerturbedNormal)));
        ${upper?'binder=0.;':''}
      }
    #endif
  `
}
