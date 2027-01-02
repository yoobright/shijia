"""Rebuild gallery-side bearing templates. All coordinates are mm.

Run offline with numpy and manifold3d 4. Axes: u along an eave (or the
cross axis of a hip), d towards the gallery, h up from the top of the sill.
See docs/returns.md for sources, scope and uncertain reconstructions.
"""
import json
from pathlib import Path
import numpy as np
from inner_bay import centre,hump
from inner_bearings import receive, ROWS
from manifold3d import Manifold as Solid, CrossSection

C, S = np.cos(np.pi/8), np.sin(np.pi/8)
K = S/C
OUT = Path(__file__).resolve().parents[1] / 'src' / 'return-data.json'
# R, sill, outer post, inner end position, existing upper beam soffit.
# Retain sub-mm GLB centre lines so the 370 mm hump does not step
# past either edge of its own sill in the contact-area check.
# Terminate porch beams on the actual centreline of the main columns.
FRAMES = [
    (14982.5,8012,2226,11537.5,2114,9015.235),
    (11537.5,12531,2114,6171.1095,2189,13816.36),
    (11037,21272,2081,6114.3754,2165.5,22480.461),
    (10658.5,30034,1899,5924.8598,2087,31259.779),
    (10225.5,38745,1862.5,5888.64665,2072,39683),
    (9638,46483,1824.5,5591.69845,1949,47233.7)]
# First timber width and top, second width, lower and upper elevations,
# original forward projection, rear bearing stations, seat head and depth.
POSTS = [
    (170,455,170,559.305,814.305,957,461.55,845,295,280),
    (182,455,182,555,810,957,461.55,850,295.3,279.5),
    (177.5,455,176.8,555,810,937,491.55,875,290,263),
    (160,442.326,166,536.562,778.889,887,461.55,845,293,280),
    (170,447,170,560,812,912,480,830,294.3,258),
    (170.6,363.899,169.7,363.899,620.296,765.208,None,672.3,297.9,272.7)]
HIPS = [
    (180,455,180,565,820,1030,539.85,877.45,295,280),
    (187,476.47,187,578,831.47,1048.485,493,867,295.3,279.5),
    (179,476.47,171.2,578,831.47,1050.693,491.55,881.55,290,263),
    (160.5,469.875,167.3,568.762,815.638,981.912,491.55,881.55,293,280),
    (178,465,178,575,830,1032.5,383,830,294.3,258),
    (172.3,357.597,172.3,357.597,613.998,882.4,None,733.55,297.9,272.7)]

def box(x0,x1,d0,d1,b,h):
    return Solid.cube((x1-x0,d1-d0,h-b)).translate((x0,d0,b))

def section(line,thickness):
    # A controlled roll below a flat upper surface. Orientation of section
    # is counter-clockwise in the d,h plane.
    return CrossSection([line]).extrude(thickness).transform(
        [[0,0,1,-thickness/2],[1,0,0,0],[0,1,0,0]])

def width_zone(start,end,w0,w1):
    return Solid.hull_points([(j*w/2,d,h) for j in (-1,1)
        for d,w in ((start,w0),(end,w1)) for h in (0,2000)])

def roll(start,end,h,H,far=False):
    profile = [(0,0),(.34,.066),(.64,.221),(.86,.46),(1,.688)]
    if far:
        profile = [profile[i] for i in (0,2,4)]
    return [(start+(end-start)*t,h+(H-h)*y) for t,y in profile]

def second(k,hip,f,d,far):
    w,_,width,bed,top,front,a,b,*_ = f
    old = w if k not in (2,5) or hip else width
    base,cap = bed,top
    if hip and k in (4,5):
        curve = [(0,0),(.41,.047),(.724,.188),(.917,.399),(1,.666)]
        L=348
    elif k==5:
        curve = [(0,0),(.4,.048),(.68,.156),(.862,.32),(.962,.496),(1,.669)]
        L=273
    else:
        curve = [(0,0),(.34,.066),(.64,.221),(.86,.46),(1,.688)]
        L=358
    if far:
        curve=[curve[0],curve[len(curve)//2],curve[-1]]
    lower=[(-front+L*(1-t),base+(cap-base)*y) for t,y in reversed(curve)]
    upper=[(-front,cap)]
    if k==4:
        lower.append((d,bed))
    else:
        lower+=roll(max((a or 220)+157,d-222),d,bed,top,far)
    upper.append((d,top))
    shape = section(lower+upper[::-1],max(old,width))
    if old!=width:
        mask=box(-old/2,old/2,-2000,40,0,2000)+width_zone(40,193,old,width)+box(-width/2,width/2,193,1450,0,2000)
        shape=shape^mask
    return shape

def block(d,h,soffit,w,depth,foot,length,ear):
    # Taper, straight neck and ears are carved from one blank.
    y=soffit-30
    flare=Solid.hull_points([(i*a/2,d+j*b/2,z) for i in (-1,1) for j in (-1,1)
        for a,b,z in ((foot,length,h),(w,depth,y))])
    return flare+box(-w/2,w/2,d-depth/2,d+depth/2,y,soffit+ear)

def side_arm(d,bed,width,length,hip,hand,far,ht=244):
    # Hip timbers follow the two actual eave lines. Across the joint
    # only the short wing continues beyond the crossing.
    l,r=(-length,length) if not hip else (-length,356)
    left=[(-x,y) for x,y in reversed(roll(-l-172,-l,bed,bed+ht,far))]
    if hip:
        right=[(139,bed),(r,bed+100),(r,bed+134),(r-127,bed+ht)]
    else:
        right=roll(r-172,r,bed,bed+ht,far)+[(r,bed+ht)]
    shape=section(left+right+[(l,bed+ht)],width)
    if not hip:
        return shape.rotate((0,0,-90)).translate((0,d,0))
    return shape.rotate((0,0,-112.5)).translate((0,d,0)) if hand<0 else shape.rotate((0,0,112.5)).translate((0,d,0))

def billet(k,hip,bed):
    R,Y,P,Z,U,_=FRAMES[k]
    end=(R-Z)/(C if hip else 1)
    width=280 if not k else 196.9
    height=420 if not k else 490
    # In plan, the eave column and inner termination set the slight skew.
    slope=0 if hip else (U-P)/end
    half=width*np.hypot(1,slope)/2
    return box(-half,half,164,end,bed,bed+height).transform(
        [[1,slope,0,0],[0,1,0,0],[0,0,1,0]])

def template(k,hip,far=False):
    f=(HIPS if hip else POSTS)[k]
    w,top,width,low,high,front,a,b,W,D=f
    parts=[]
    def store(key,body,dir=1):
        parts.append((key,body,dir))
    # The second arm itself continues into the beam on the fourth storey.
    # The fifth has a short arm immediately below the long one.
    arm=second(k,hip,f,(164 if k==4 else b+95),far)
    if k or not hip:
        store('arm',arm)
    if k<4:
        first=block(a,top,low,W,D,w,180 if hip and not k else 190,77.5)
        store('first',first-arm)
    if k==3:
        if hip:
            h,H=914.526,1161.4
            q=[(-x,y) for x,y in reversed(roll(1072.585,1430.585,h,H,far))]
            q += [(164,h),(164,H),(-1430.585,H)]
        else:
            q=[(-1502,876.366),(164,894.19),(164,1144.44),(-1293,1125.13),(-1520,918.366)]
        store('nose',section(q,w))
    if k==4 and not hip:
        store('nose',section([(-1300,925),(164,925),(164,1193),(-885,1193),(-1300,957)],170))
    if k==4:
        high=top
        bed=low
        width=w
    elif not k:
        bed=930
    else:
        bed=high+(104.6 if k!=5 else 99.0)
    beam=billet(k,hip,bed)
    if k==5:
        # On the fifth storey the end of the beam forms the projecting
        # shuatou. Retain the visible head and its roll, then carry it
        # through the first horizontal arm, not just up to one side.
        if hip:
            beam=beam+box(-92.2,92.2,80,183,728.8,983.8)
        else:
            z=section([(-401.86,735.1),(190,735.1),(190,987.1),(-401.86,987.1)],169.7)
            beam=beam+z
            q=[(239.9,735.1),(410.7,760.23),(495.26,817.92),(519.9,899.19),(519.9,991.5)]
            wing=section([(-x,y) for x,y in q[::-1]]+q,188.1)
            wing=wing.rotate((0,0,-90)).translate((0,-13.95,0))
            shared=beam^wing
            low=box(-250,250,-190,140,0,856)
            beam=beam-(shared^low)
            wing=wing-(shared-low)
            store('headCross',wing,0)
    if k in (1,2):
        # Follow the underside of the lower ang. The rear end of the
        # existing ang stays in place. Continue the bevel across the
        # width of the new beam, leaving the lower part unbroken.
        profile=(
            ((-1672,604.179,380,1369.523),(-1830,526,380,1509.958)),
            ((-1667,548.355,380,1433.125),(-1785,526,540,1561.161)))
        d,h,z,H=profile[k-1][hip]
        m=(H-h)/(z-d)
        beam=beam-section([(110,h+(110-d)*m),(z,H),(z,2300),(110,2300)],700)
    if k==4:
        # A single rear dou. The outer face of the old second timber
        # terminates in the beam behind the backing.
        centre=a
    else:
        centre=b
    # A cross socket is wider than an ordinary sandou, especially where
    # the two short returns intersect across the hip.
    # Liang, second outer post: one transverse arm above the beam,
    # not the double arm of L1. No second set of sockets underneath.
    cross=k in (0,1,3,5) or k==2 and hip
    depth=((436 if not k else 408) if hip and cross else 314)
    span=(424 if not k else 372)
    seat=block(centre,high,bed,span,depth,width,190,77.5)
    if cross:
        t=(170,168,166,166,166,162.6 if hip else 165.6)[k]
        length=520 if k==1 and not hip else (728,455,530,450,540,448)[k]
        layers=[side_arm(b,bed,t,length,hip,side,far) for side in ((-1,1) if hip else (0,))]
        if hip:
            # The two oblique stocks cross; give each exactly one half
            # of the common depth (one layer also houses the beam). No coincident buried solids.
            shared=layers[0]^layers[1]
            stop=box(-900,900,0,2000,0,bed+83)
            layers=[layers[0]-(shared-stop),layers[1]-(shared^stop)]
        # Keep a continuous lower half in the transverse arm and a
        # continuous upper half in the beam. Carve the slot in the dou
        # against both actual directions, including the oblique beam.
        notch=box(-900,900,0,2050,0,bed+(159 if hip else 112))
        for j,p in enumerate(layers):
            overlap=p^beam
            beam=beam-(overlap^notch)
            p=p-(overlap-notch)
            store('wing'+str(j),p,0 if not hip else (2+j))
            seat=seat-p
    seat=seat-beam
    store('joint',seat)
    store('beam',beam)
    if 0<k<5:
        # The upper longitudinal tie terminates at the existing gallery
        # rings. Keep daylight above the main beam across the gallery.
        _,Y,_,_,_,level=FRAMES[k]
        upper=level+500-Y
        tie=billet(k,hip,upper-178)^box(-750,750,0,7000,0,upper)
        # Meet the actual tail of the ang. The narrow tenon fits
        # beneath the existing top course, with an uncut shoulder.
        offset=540 if hip and k==2 else 380 if k in (1,2) else 164
        tie=tie-box(-400,400,0,offset,0,2300)
        outer,inner=[(687.47,4917.76),(441.67,4490.62),(612.41,4269.32),(651.39,3904.85)][k-1]
        outer+=15
        outer,inner=(outer/C,inner/C) if hip else (outer,inner)
        if hip:
            # The two ring faces meet on the hip axis.
            endcut=box(-550,550,inner,7500,upper-67,2300)
            for sign in (-1,1):
                def slant(body):
                    return body.transform([[1,0,0,0],[sign*K,1,0,0],[0,0,1,0]])
                tie=tie-slant(box(-550,550,-500,outer,upper-67,2300))
                endcut=endcut^slant(box(-550,550,inner,7500,upper-67,2300))
            tie=tie-endcut
        else:
            tie=tie-box(-550,550,0,outer,upper-67,2300)
            tie=tie-box(-550,550,inner,7500,upper-67,2300)
        # The transverse over-beam is housed in the main beam.
        # Its depth is limited by the preserved contact at the lower
        # intersection. The corner of the second storey is a single
        # bearing here, not a copy of the first storey's double arm.
        h=upper-178
        place=b
        shift=0 if hip else (FRAMES[k][4]-FRAMES[k][2])*place/(FRAMES[k][0]-FRAMES[k][3])
        if not hip or k in (3,4):
            height=(0,235,218,224,239)[k]
            e=h-96
            level=e-height
            thick=168 if k!=3 else 166
            # Two upper returns only at the documented crossed corner.
            # Keep the full flat width above both outside blocks.
            # On the hip only the return into the other bay is short.
            length=(0,853,590,780,500)[k]
            layers=[side_arm(b,level,thick,length,hip,j,False,height).translate((shift,0,0))
                    for j in ((-1,1) if hip else (0,))]
            if hip:
                a,z=layers
                overlap=a^z
                bottom=box(-720,720,0,1600,0,level+height*.62)
                layers=[a-(overlap^bottom),z-(overlap-bottom)]
            low=box(-750,750,0,1500,0,min(bed+490-47,level+82))
            for j,arm in enumerate(layers):
                overlap=beam^arm
                beam=beam-(overlap-low)
                arm=arm-(overlap^low)
                store('saddle'+str(j),arm,0 if not hip else (2+j))
            # End dou on the first and third floors. The lower arm
            # determines their position. The upper arm follows the
            # beam and may be offset. Do not borrow that skew for
            # the two feet. No third block inside the solid beam.
            if k in (1,3):
                reach=(520 if k==1 else 450)-196.9/2
                for j in (-1,1):
                    dou=block(0,bed+244,level,W,D,196.9,t,68)
                    dou=dou.translate((j*reach,0,0))
                    if hip:
                        dou=dou.rotate((0,0,j*22.5))
                    dou=dou.translate((0,b,0))
                    for profile in layers:
                        dou=dou-profile
                    assert (beam^dou).volume()<.1
                    store('tipSeat'+str(j),dou,0 if not hip else (4 if j>0 else 5))
            foot=164
            # The edge of a diagonally crossing top is not a
            # rectangular 168 mm wide area in plan.
            bottomLength=148 if not hip else 104
        else:
            e=bed+490
            foot,bottomLength=182,182
        cap=block(place,e,h,316,304,foot,bottomLength,67).translate((shift,0,0))
        store('saddleSeat',cap-tie)
        parts=[(n,beam if n=='beam' else old,d) for n,old,d in parts]
        store('tie',tie)
    return parts


# The infill bays do not carry a beam spanning the ambulatory. The two
# shorter porch bays sit higher and use a separate section. The second
# eave infill is already built by paired-seats.js.
INFILL={
    # width, upper width, top, bed, high, station 1, station 2, beam depth, arm length
    0:(166,166,471.925,569.118,819.042,461.55,845,170,520),
    1:(155,155,783,883,1138,461.55,850,158,520),
    3:(160.5,160.5,458.347,550.259,786.606,461.55,845,166,495),
    4:(164,164,474.003,560,812,441.55,830,166,500),
    # Li et al., table 14, outer infill linggong 1042.6 mm long.
    # The linggong is on the rear jump. The front carries the short cap.
    5:(165.4,172.9,673.798,779.499,1043.697,346.7,678.6,155.4,521.3),
    6:(166,166,643.601,707.225,870.826,461.55,845,164,450)}

def infill(k):
    w,v,h,H,y,a,b,t,L=INFILL[k]
    pieces=[]
    def store(key,body,dir=1):
        pieces.append((key,body,dir))
    W,D=(290,263) if k in (0,1,3,6) else (294.3,258) if k==4 else (297.9,272.7)
    floor = {0:920,1:1240,3:891.206,4:925,5:1146.5,6:945}[k]
    ear=52 if k==6 else 77
    axial=box(-v/2,v/2,80,b+100,H,y)
    first=block(a,h,H,W,D,w,180,ear)
    if k==4:
        # The overview had replaced the level seat with a long diagonal.
        # Restore the same bearing surface as the detailed member.
        f=(w,h,v,H,y,912,a,b,W,D)
        axial=second(k,False,f,932,False)
        store('midArm',axial)
    if k in (0,3):
        # Cross at the head of the first jump. Keep a full lower half
        # in one timber and a full upper half in the other.
        f=(w,h,v,H,y,887 if k==3 else 957,a,b,W,D)
        axial=second(k,False,f,b+100,False)
        cross=side_arm(a,H,t,458,False,-1,False,y-H)
        joint=axial^cross
        low=box(-550,550,50,1400,0,H+(y-H)/2)
        axial=axial-(joint^low)
        cross=cross-(joint-low)
        store('midArm',axial)
        store('lowCross',cross,0)
        first=first-cross
    store('midFirst',first-axial)
    # A transverse seat, also let in around the shuatou where present.
    cross=side_arm(b,floor,t,L,False,-1,False,202 if k==6 else 243)
    seat=block(b,y,floor,320,300,v,180,ear)
    if k in (3,4,5):
        # Retain the exact eave end of the nose, turn up the short
        # gallery tip. No longitudinal beam passes through this bay.
        height=242 if k in (3,4) else 187
        if k==3:
            path=[(-1502,881.76),(164,floor)]
            back=[(-1293,1130.52),(-1520,923.76)]
        elif k==4:
            path=[(-1300,925)]
            back=[(-885,1193),(-1300,957)]
        else:
            path=[(125,floor)]
            back=[(125,floor+height)]
        path += [(b+85,floor),(b+212,floor+89),(b+212,floor+117),
                 (b+61,floor+height)] +back
        nose=section(path,v)
        if k==5:
            # A vertical half-lap. Cutting only the shared volume would
            # enclose the shuatou under a 56–64 mm bridge, trapping its two
            # shoulders on opposite sides of the linggong. Keep the same
            # envelope and seat plane. The upper wood now runs with the nose.
            lower=box(-v/2,v/2,b-t/2,b+t/2,floor-1,floor+105)
            upper=box(-v/2,v/2,b-t/2,b+t/2,floor+105,floor+243)
            cross=cross-upper
            nose=(nose-lower)+upper
            # These prisms contain the two pieces' entire common
            # footprint. No cap can be left in the path above the bed.
            assert (cross^upper).volume()<.01
            assert (upper-nose).volume()<.01
            assert (nose^lower).volume()<.01
            assert (cross^nose.translate((0,0,.1))).volume()<.01
            bite=(cross^nose.translate((0,0,-.1))).volume()
            assert abs(bite-.1*v*t)<.01
        else:
            overlap=cross^nose
            low=box(-600,600,0,1500,0,floor+105)
            cross=cross-(overlap-low)
            nose=nose-(overlap^low)
        seat=seat-nose
        store('midNose',nose)
    store('midJoint',seat-cross)
    store('midCross',cross,0)
    return pieces

def encode(parts):
    result={}
    for i,(name,body,direction) in enumerate(parts):
        body=body.simplify(0.012)
        assert len(body.decompose())==1 and body.volume()>0, name
        for other,p,_ in parts[:i]:
            assert (body^p).volume()<1,(name,other,(body^p).volume())
        mesh=body.to_mesh64()
        vertices=np.rint(mesh.vert_properties[:,:3]*100).astype(int)
        faces=np.array(mesh.tri_verts)
        assert len(vertices)==len(np.unique(vertices,axis=0)),name
        a,b,c=vertices[faces].transpose((1,0,2))
        assert np.all(np.linalg.norm(np.cross(b-a,c-a),axis=1)>1),name
        result[name]=[direction,vertices.flatten().tolist(),faces.flatten().tolist()]
    return result

def fifth_wall(pair):
    # The fifth storey shuatou crosses the two existing long boards.
    # Cut their housings before assembly, through both angular mitres
    # and the face of the hidden lining. Keep the outer atlas projection.
    R,Y,P,*_=FRAMES[5]
    def blocks(side):
        return {key:p for key,p,_ in pair[side]}
    def tilt(body):
        return body.transform([[C,-S,0,R*K],[S,C,0,0],[0,0,1,0]])
    main=blocks(0)
    atPost=(main['headCross']+main['beam']).translate((P,0,0))
    atHip=tilt(blocks(1)['beam'])
    mitre=box(0,3000,-300,300,0,2500).transform([[1,K,0,R*K],[0,1,0,0],[0,0,1,0]])
    result=[]
    for t,(near,far,b,h) in enumerate(((-59,107,735.1,842.9),(-11,93,842.9,893.9),
                                       (-59,107,893.9,1001.7),(-11,93,1001.7,1052.7),
                                       (107,206,735.1,1052.7))):
        board=box(-4250,4250,near,far,b,h)
        for q in (mitre,atPost,atHip):
            board=board-q-q.mirror((1,0,0))
        result.append([near,far,b,h,[encode([('stock',a,0)])['stock'][1:]
                    for a in board.decompose()]])
    return result

def generate():
    data=[]
    for k,(r,y,x,z,inner,upper) in enumerate(FRAMES):
        item=dict(r=r,y=y,x=x,upper=upper)
        pair=[template(k,j) for j in (0,1)]
        if k:
            parts,ring=receive(k,FRAMES[k],*pair,box,section,block,roll)
            bay=centre(k,FRAMES[k],ROWS[k][0],ring,section,block,box)
            item['bay']=encode(bay)
            item.update(ri=z+200,lift=ROWS[k][0],inside=encode(parts),ring=encode(ring))
        if k==5:
            item['boards']=fifth_wall(pair)
        if k==3:
            # The third inner cardinal infill has a saddle in its raised
            # wing. Cut the matching relief in the deep ring overhead.
            ri=z+200
            body=box(-3000,3000,-264.32,280,1658.779,1947.779)
            for sign in (-1,1):
                body=body-box(0,1800,-380,380,0,2300).transform(
                    [[sign,-sign*K,0,sign*ri*K],[0,1,0,0],[0,0,1,0]])
            body=body-box(-1054,1054,-350,350,1000,1674)
            body=body-box(-170,170,-350,350,1000,1735.779)
            for hand in (-1,1):
                body=body-box(-170,170,min(hand*180,hand*350),max(hand*180,hand*350),1000,1846.7)
            # Both kinds of L3 bay share the support, although the
            # capital above it is different in alternating octants.
            item['hump']=encode([('hump',hump(ROWS[k][0],section),0)])['hump']
            item['binder']=encode([('binder',body,0)])['binder']
        for hip,kind in enumerate(('post','hip')):
            specs=HIPS if hip else POSTS
            width=specs[k][0] if hip or k!=2 else specs[k][2]
            if k==5:width=specs[k][2]
            body=encode(pair[hip])
            item[kind]=dict(width=width,parts=body)
        if k in INFILL:
            item['middle']=encode(infill(k))
        if k==0:
            item['outer']=encode(infill(6))
        data.append(item)
    OUT.write_text(json.dumps(data,separators=(',',':'))+'\n')
    print('Checked bearing solids, template bytes',OUT.stat().st_size)
if __name__=='__main__':
    generate()
