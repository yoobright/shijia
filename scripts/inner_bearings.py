"""Corner at the inner end of three gallery beams. Units are mm.

Local d increases towards the centre of the tower. The beams arriving
from the two flat posts do not lie on the angular bisector. Receive
these on the head timbers, one to each side of the column, as described
in 梁思成《山西应县佛宫寺辽释迦木塔》内转角铺作、梁袱.
"""
import numpy as np

C, S = np.cos(np.pi/8), np.sin(np.pi/8)
K = S/C
# Raise of the inner sill, rear station, four existing projections,
# underside of the inner ceiling rim (expressed as a plan distance).
# The first three inner rows stand a course higher than the outer ones.
ROWS = [
    None,
    (355,460,520.02,920.03,1396.29,1872.54,1739.405),
    (355,451.55,520.02,920.04,1369.23,1818.42,1685.289),
    (341,451.55,507.78,898.39,1288.05,1656.06,1522.926),
    (0,521.55,513.9,909.21,1304.29,1677.71,1544.578),
    (0,521.55,529.2,936.27,1320.52,1780.54,1647.403)]

def lap(a,b,z,box):
    overlap=a^b
    low=overlap^box(-3300,3300,-2500,4000,-200,z)
    return a-(overlap-low),b-low

def cross3(axial,left,right,h,H,box):
    """Reserve a continuous tongue in each piece of a three-way lap."""
    a,b=h+(H-h)*.32,h+(H-h)*.66
    left,right=lap(left,right,a,box)
    axial,left=lap(left,axial,b,box)[::-1]
    axial,right=lap(right,axial,b,box)[::-1]
    return axial,left,right

def receive(k,frame,post,angle,box,section,block,roll):
    lift,rear,d1,d2,d3,d4,rim=ROWS[k]
    rim+=59.9/C
    R,Y,P,Z,U,upper=frame
    ri=Z+200
    # Express a flat beam in the coordinates of the inner corner.
    dz=R-ri
    dx=P-ri*K
    D=dz/C
    td=(U-P)/(R-Z)
    span=-dx-td*dz
    origin=C*dx-S*dz
    offset=-S*dx-C*dz
    def local(p):
        return p.transform([[C,S,0,origin],[-S,C,0,offset],[0,0,1,0]])
    def unroll(p):
        return p.transform([[C,-S,0,-dx],[S,C,0,dz],[0,0,1,0]])
    def mirror(p):
        return p.mirror((1,0,0))
    def side(p,x):
        return p.transform([[C,S,0,-C*x],[-S,C,0,S*x],[0,0,1,0]])
    def take(items,key):
        return next(body for name,body,_ in items if name==key)
    def put(items,key,body):
        for i,(name,old,direction) in enumerate(items):
            if name==key:
                items[i]=(key,body,direction)
                return
        raise KeyError(key)
    # The shorter interior rolls have three facets. Keep the level bed,
    # full bearing footprint and end height at both resolutions.
    def short(a,b,h,H):
        return [(a+(b-a)*t,h+(H-h)*v) for t,v in
                ((0,0),(.45,.092),(.79,.357),(1,.688))]
    def arch(start,end,w,h,H,length=200):
        line=[(-z,y) for z,y in reversed(short(-start-length,-start,h,H))]
        line+=short(end-length,end,h,H)
        return section(line+[(end,H),(start,H)],w)
    def pad(d,h,y,w,t):
        return block(d,h,y,310,310,w,t,78 if k!=5 else 64)
    result=[]
    def store(name,p,grain=1):
        result.append((name,p,grain))

    # The fourth jump reaches the existing ceiling rim. The main beam,
    # not a second copy of an arm, carries through to the second jump.
    flat=take(post,'beam')
    hip=take(angle,'beam').translate((0,-D,0))
    sideH=flat.bounding_box()[2]
    bed=hip.bounding_box()[2]
    h=lift+(200 if k<5 else 265)
    H=sideH-104.6 if k<=4 else 537
    H2=bed+(244 if k<=4 else 136)
    h3=H2+(91 if k<=4 else 48)
    h4=upper+500-Y-178
    H3=h4-(90 if k<=4 else 48)
    H4=h4+178
    assert h3+113<H3
    # Align the two lateral beam seats with the actual skewed beam
    # centrelines where they cross the inner line of columns.
    # Inner-corner hand samples, Li tables 5–6. The exposed
    # shoulder of the through beam narrows on the hall side.
    primary=168.9 if k==3 else 172
    rail=160.3 if k==3 else 168
    first=arch(-rear-111,d1+111,primary,h,H)
    arms=arch(-566,span+176,rail,h,H).rotate((0,0,67.5))
    first,left,right=cross3(first,arms,mirror(arms),h,H,box)
    # Chen gives the broad dimension of a corner capital (620/470)
    # but does not give a square plan. Keep the depth within the two
    # mitred 370-wide sills, including the crown at the inner corner.
    shoe=block(0,lift,h,620,520,470,330,107)
    # Chamfer just the two heels outside the mitred sill. Relieve
    # the short central splinters between the oblique mortises.
    for sign in (-1,1):
        heel=section([(-480,lift-40),(-145,lift-40),(-415,lift+230),(-480,lift+230)],920)
        shoe=shoe-heel.rotate((0,0,sign*22.5))
        notch=box(185,340,-45,45,h,h+115)
        shoe=shoe-(notch if sign>0 else mirror(notch))
    store('cornerBase',shoe-first-left-right,0)
    store('inward',first)
    store('atLeft',left,5)
    store('atRight',right,4)
    # Slight swept end beyond the head timber. Continue the same
    # lateral skew as the member over the gallery.
    start=R-Z
    w=196.9*np.hypot(1,td)
    tail=section([(0,sideH),(116,sideH),(234,sideH+82),(234,sideH+113),
                  (58,H2),(0,H2)],w).transform(
                      [[1,td,0,U-P],[0,1,0,start],[0,0,1,0]])
    flat=local(flat+tail)
    halfArm={3:173,5:178.1}.get(k,196.9)/2
    hip=hip+box(-halfArm,halfArm,200/C,d2+110,bed,bed+490)
    # Reduced head exposed towards the hall. No beam overlaps the
    # third jump; a flat seat remains under its entire foot.
    top=section([(-572,bed+490),(-221,H2),(d2+150,H2),
                 (d2+150,2400),(-572,2400)],500)
    hip=hip-top
    flat=flat-side(top,span)
    end=short(d2-101,d2+110,bed,H2)
    hip=hip-section([(d2-101,bed-100),(d2+110,bed-100)]+end[::-1],500)
    # The head timbers meet at the column. The side beams lap them
    # above the side seats, independently of the central beam.
    upper=160.3 if k==3 else 170
    second=box(-upper/2,upper/2,-220,span+176,max(sideH,bed),H2).rotate((0,0,67.5))
    hip,left,right=cross3(hip,second,mirror(second),bed,H2,box)
    flatBefore=flat
    flat,left=lap(flat,left,bed+(H2-bed)*.5,box)
    backFlat,right=lap(mirror(flatBefore),right,bed+(H2-bed)*.5,box)
    store('upperLeft',left,5)
    store('upperRight',right,4)
    for j,where in enumerate((-rear,0,d1)):
        seat=block(where,H,bed,288,286,primary,180,71) if j==2 else pad(where,H,bed,primary,180)
        if j==1:seat=block(0,H,bed,345,380,primary,180,70)
        store('innerSeat'+str(j),seat-hip-left-right)
    padL=side(pad(0,H,sideH,180,rail),span)-flat-left
    store('flatSeatL',padL,2)
    store('flatSeatR',mirror(padL),3)
    # One more transverse course keeps the upper ring off the end
    # grain of the beam. Cut the mouth parallel to the ring itself.
    axisSeat=pad(0,H2,h3,180,min(upper,166))-box(-300,300,-upper/2,upper/2,h3,2000)
    store('tieBedL',side(axisSeat,span),2)
    store('tieBedR',mirror(side(axisSeat,span)),3)
    put(post,'beam',unroll(flat))
    put(angle,'beam',hip.translate((0,D,0)))

    third=arch(d2-318,d3+108,172,h3,H3,158)
    # Follow the lines of both sides of the octagon at the second
    # jump. Some levels have a mitre, others a short crossed return.
    d0=0 if k in (2,3) else -266
    edge=short(350,548,h3,H3)+[(548,H3)]
    join=[(d0,h3)] if d0==0 else [(d0+88,h3),(d0,h3+54)]
    face=section(join[::-1]+edge+[(d0,H3)],168).rotate((0,0,67.5))
    if d0==0:
        face=section([(-94,h3)]+edge+[(-94,H3)],168).rotate((0,0,67.5))
        face=face^box(-750,0,-700,700,0,2200)
    face=face.translate((0,d2,0))
    third,left,right=cross3(third,face,mirror(face),h3,H3,box)
    seat=block(d2,H2,h3,352,384,min(184,2*halfArm),180,64 if k==5 else 76)
    store('frontSeat',seat-left-right-third)
    store('third',third)
    store('chevronL',left,5)
    store('chevronR',right,4)
    # The rim is mitred. Its near face recedes by tan(pi/8)
    # on each side of the bisector.
    if k<5:
        tie=take(angle,'tie').translate((0,-D,0))
        # Complete the internal end against the rim. Leave the top
        # housing unchanged underneath the existing gallery binder.
        foot=box(-98.45,98.45,200/C,rim+110,h4,H4-67)
        tie=tie+foot
        # Carry the flat ties beyond the line of inner columns.
        # Keep the bottom half over the ring and let its upper half
        # into the transverse timber. The skew differs on each level.
        inner=take(post,'tie')
        rebate=box(-360,360,dz-180,dz+180,h4+55,H4+20)
        inner=inner-rebate
        tongue=inner.translate((P,-dz,0))
        put(post,'tie',inner)
    else:
        tie=box(-92,92,-88,rim+110,h4,H4-67)
    for j in (-1,1):
        cutter=box(0,200,rim,2400,0,2600).transform([[j,0,0,0],[K,1,0,0],[0,0,1,0]])
        tie=tie-cutter
    if k<5:
        put(angle,'tie',tie.translate((0,D,0)))
    else:
        store('fourth',tie)
    store('apex',pad(d3,H3,h4,172,172)-tie)
    for name,body,axis in result:
        for title,p in (("flat",flat),("far",mirror(flat)),("corner",hip),("tie",tie)):
            assert (body^p).volume()<1 or title=="tie" and k==5 and name=="fourth",(k,name,title,(body^p).volume())
    assert (flat^hip).volume()<1 and (flat^mirror(flat)).volume()<1
    assert (backFlat^mirror(flat)).volume()>flat.volume()-.1
    # A single pair of mitred ring timbers per facade. Resolve the
    # corners against the actual tie width. Retain the earlier ceiling
    # rim and its contact datum. L3 already has an independently fitted
    # lintel and canted infill between the two halves.
    ring=[]
    for i,(half,b,t) in enumerate(((upper/2,h3,h4),(180,h4,H4-(67 if k<5 else 28)))):
        inset=(98.45 if k<5 else 92)/C if i else 0
        right=box(-3100,3100,-half,half,b,t)
        for j in (-1,1):
            cutter=box(0,3000,-250,250,0,2600).transform(
                [[j,-j*K,0,j*(ri*K-inset)],[0,1,0,0],[0,0,1,0]])
            right=right-cutter
        if i and k<5:
            right=right-tongue-mirror(tongue)
        if k==3:
            for j in (-1,1):
                end=1054
                body=right^box(min(j*end,j*3000),max(j*end,j*3000),-300,300,0,2600)
                ring.append(('ring'+str(i)+str(j),body,0))
        else:
            if i:
                # An existing inner ceiling tie crosses at the centre.
                right=right-box(-92,92,-81,350,h4-30,2300)
            ring.append(('ring'+str(i),right,0))
    return result,ring
