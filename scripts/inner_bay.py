"""Four forward projections of the inner infill, dimensions in mm.

Liang: only the oblique bays on the third floor have these four
projections. The four straight bays are handled in paired-seats.js.
Keep a continuous timber where an arm is expressed in the fascia,
and leave a single dou directly under the innermost ring.
"""
import numpy as np
from inner_bearings import lap

# Old centre lines of the upper ring and the floor-specific cap datum
# constrain the available stock. The individual housings are estimates.
# first, second, third, fourth, transverse thickness, top of third row
# plus its blocks, effective block rise, terminal rise, reach of mudao.
BAYS = [
    None,
    (481.55,850,1290,1730,168,1271.07,75,104.6,560),
    (461.55,850,1250,1680,170,1271.07,72,104.6,560),
    (461.55,830,1190,1530,158,1255.238,72,104.6,560),
    (471.55,840,1205,1550,166,910,73,104.6,540),
    (481.55,865,1220,1645,166,896.998,66,78,570)]

# Root thickness of radial arms. Li et al., tables 5–6. These are
# samples of inner infill, separate from the corner and the outer ring.
# The third and fourth arm dimensions are inferred. The diagonal arms
# on L3 are not identified by the table and keep their own profile.
ROOTS=[None,(167,163),(170,163),(163.3,172),(172,172),(166.5,167.3)]
# Reference for the two rear projections together. Chen survey,
# reproduced by Xiao, table 9. Not a survey of the individual mortises.
REAR=[0,830,850,850,840,860]

def hump(sill,section):
    # Liang, first inner infill. Low, broad support below the capital.
    # A 68 mm rise follows the order of magnitude of the L5 research
    # sample 15242. Keep the actual sill and shoulder elevations.
    edge=[(540,sill),(540,sill+16),(420,sill+23),(359,sill+44),
          (286,sill+62),(230,sill+68)]
    shape=[(-u,h) for u,h in edge[::-1]]+edge
    return section(shape,370).rotate((0,0,-90))

def centre(k,frame,sill,ring,section,block,box):
    first,second,third,fourth,t,b4,rise,capRise,length=BAYS[k]
    h=frame[-1]+341-frame[1]
    b=sill+200
    pitch=(b4-b)/3
    H=h-capRise
    step=98.45
    rear=REAR[k]
    widths=(*ROOTS[k],172,172)
    wing=(0,159,150,166,166,166)[k]
    # Table 8 covers the ordinary small flank blocks, not the
    # crossing blocks, inclined seats, or larger end fitting.
    heads=(None,(300,280),(295,273),(292.8,276),(300,280),(297.9,272.7))[k]
    stock=[]
    def store(n,p,axis):
        stock.append((n,p,axis))

    if k!=3:store('hump',hump(sill,section),0)

    def profile(a,b,x,h,H,turn=173):
        # Reserve a sufficient flat shoulder UNDER each lower seat.
        # The roll only cuts the underside at the cantilever tips.
        def ends(a,j):
            return [(a+j*turn*s,h+(H-h)*u)for s,u in
                    ((1,0),(.52,.09),(.16,.36),(0,.68))]
        return section(ends(-a,1)[::-1]+ends(b,-1)+[(b,H),(-a,H)],x)
    def cut(solid,arms):
        for _,arm,_ in arms:
            solid=solid-arm
        return solid
    def compound(h,H,parts):
        # At a common intersection each stock keeps a continuous part
        # of its depth. The slot depths are inferred, not surveyed.
        for i,(name,p,grain) in enumerate(parts):
            for j in range(i+1,len(parts)):
                key,q,g=parts[j]
                p,q=lap(p,q,h+(H-h)*(i+1)/len(parts),box)
                parts[j]=key,q,g
            parts[i]=name,p,grain
        return parts

    def blank(u,d,z,soffit,width,depth,a=300,size=292):
        return block(d,z,soffit,a,size,width,depth,62).translate((u,0,0))

    # The first two tiers. On L3 one radial and two diagonal arms
    # cross in a single capital. Each arm returns to both sides.
    tiers=[]
    for i,(d,L) in enumerate(((first,length),(second,920),(third,1030),(fourth,0))):
        lo=round(b+pitch*i,3) if i<3 else b4
        hi=round(b+pitch*(i+1),3)-rise if i<3 else H
        w=widths[i]
        back=first if i==0 else rear
        p=profile(back+step,d+step,w,lo,hi)
        if i>=2 and k in (2,4):
            # Liang, L4 inner infill. Only the member at the SECOND
            # gallery-side crossing has an exposed wing there. The
            # corresponding L2 member stops at the inside of the lintel.
            # Compare Wang 11343/11367 and 3312/3328. Keep the upper
            # face of the transverse timber whole under the next block.
            face=-rear+wing/2
            p=p-box(-140,140,-1600,face,lo-1,hi+1)
            if k==4 and i==2:
                # One continuous tongue on the axial timber. Size the
                # clipped end relative to our existing t and course.
                lip=face-wing
                f=hi-lo
                top=lo+.83*f
                bottom=lo+.24*f
                head=[(face,bottom),(lip,bottom),(lip-.30*wing,lo+.47*f),
                      (lip-.35*wing,lo+.74*f),(lip-.40*wing,top),(face,top)]
                p+=section(head[::-1],w)
        arms=[('spoke'+str(i),p,1)]
        if k==3 and i<2:
            for j in [-1,1]:
                reach=np.sqrt(2)*d+step
                length_back=np.sqrt(2)*(rear if i else d)+step
                arm=profile(length_back,reach,156,lo,hi).rotate((0,0,j*45))
                arms.append(('diagonal%d_%d'%(i,j),arm,6 if j<0 else 7))
        if i<3:
            # Retain a broad flat over each of the two lower seats.
            transverse=profile(L,L,t,lo,hi,96 if i==2 else 162)
            arms.append(('wall'+str(i),transverse.rotate((0,0,-90)),0))
        if i==1 and k in (2,4,5):
            # First-jump wings on the gallery side of L2 and L4.
            # L5 has them on both faces. Short clipped tips, not
            # another tier of long projecting arms.
            for j in ((-1,1) if k==5 else (-1,)):
                q=[(134,lo),(332,lo+(hi-lo)*.45),(332,lo+(hi-lo)*.65),(208,hi)]
                stub=section([(-u,h) for u,h in q[::-1]]+q,wing)
                stub=stub.rotate((0,0,-90)).translate((0,j*first,0))
                arms.append(('shortWing'+str(j),stub,0))
        if i>=2:
            for j in (-1,1):
                # End returns over the second jump. At the diagonal
                # bay the long single member receives all three lines.
                # At the diagonal end keep the roll outside both the
                # angled lower seat and the foot of the edge block.
                station=second if j>0 else rear
                span=520 if i==2 else 865
                if k==3:
                    # Both transverse arms run past the last seat.
                    span=station+(216 if i==3 else 202)
                body=profile(span,span,wing,lo,hi,94 if k==3 else 178)
                body=body.rotate((0,0,-90)).translate((0,j*station,0))
                arms.append(('cross%d_%d'%(i,j),body,0))
        if i<2:
            arms=compound(lo,hi,arms)
        else:
            # The underside rolls up at the exposed rear end.
            # Carry the upper portion over the crossing so that the
            # projecting tip remains part of the same blank.
            spoke,trans=arms[0],arms[1:]
            name,p,axis=spoke
            arms=[]
            for key,q,g in trans:
                if k==4 and key=='cross2_-1':
                    q=q-p
                else:
                    q,p=lap(q,p,(lo+hi)/2,box)
                arms.append((key,q,g))
            arms.insert(0,(name,p,axis))
        if i==3:
            # The fourth arm and the through fascia at the column
            # intersect on a half lap. Fill only the diagonal bay on L3.
            name,arm,axis=arms[0]
            if k==3:
                board=box(-1054,1054,-85,85,b4,h-19)
                cap=box(-1054,1054,-180,180,h-19,1674)
                cap=cap+box(-170,170,-180,180,1674,1735.779)
                store('wallCap',cap,0)
                label='wall3'
            else:
                label,board,_=ring[0]
            arm,board=lap(arm,board,lo+(hi-lo)/2,box)
            arms[0]=name,arm,axis
            if k==3:arms.append((label,board,0))
            else:ring[0]=label,board,0
        tiers.append(arms)
        stock.extend(arms)
    # One integral seat, with the mouth cut to all the timbers passing
    # through it. No free-standing vertical cards for the cheeks.
    # The two straight crossings have a smaller capital than the
    # corner. Chen's measured infill stock (420/290) leaves paired
    # cheeks. The L3 radial and two diagonal crossings occupy eight
    # sectors and require a broader head than a straight infill.
    top=520 if k==3 else 420
    shoe=block(0,sill+68,b,top,top,290,290,90)
    store('bayBase',cut(shoe,tiers[0]),0)
    for i in range(3):
        z=round(b+pitch*(i+1),3)
        lo=z-rise
        def add(name,u,d,a=widths[i],e=2*step,axis=1,angle=0):
            size=heads if name.startswith(('flank','edge')) else (300,292)
            q=blank(u,d,lo,z,a,e,*size)
            if angle:
                q=q.rotate((0,0,angle))
            if i==2 and d==0:
                q=q-box(-1400,1400,-85,85,b4,b4+100)
                if not u:q=q-box(-widths[3]/2,widths[3]/2,-200,200,b4,b4+100)
                store(name+str(i),q,axis)
            else:
                seat=cut(q,tiers[i+1])
                if angle and i==1:
                    # Continue the slot to the end of the blank. A
                    # triangular sliver beyond the rolled end would be
                    # short grain and would not brace the transverse arm.
                    reach=rear if d<0 else second
                    y=-reach if d<0 else reach
                    seat-=box(-1300,1300,y-wing/2,y+wing/2,z,z+100)
                store(name+str(i),seat,axis)
        add('centre',0,0)
        stations=(first,second,third)
        for side in [-1,1]:
            tag='N' if side<0 else 'P'
            # A pair of feet on each transverse arm at the wall.
            u=(length,920,1030)[i]-step
            if not (i==0 and k==3):
                add('flank'+tag,side*u,0,2*step,t,0)
            if i<2:
                d=side*(rear if side<0 and i==1 else stations[i])
                add('end'+tag,0,d)
                if k==3:
                    for j in (-1,1):
                        add('angle%s%d'%(tag,j),0,np.sqrt(2)*d,156,2*step,6 if j<0 else 7,j*45)
            elif i==2:
                d=side*(rear if side<0 else second)
                # Where the through member is housed below the top,
                # let the full foot land within the transverse width.
                add('end'+tag,0,d,e=wing if side<0 and k in (2,4) else 2*step)
                reach=abs(d) if k==3 else 520-step
                for j in (-1,1):
                    add('edge%s%d'%(tag,j),j*reach,d,2*step,wing,0)
        if i==2:add('tip',0,third)
    # The existing centre ceiling tie interlocks with the gallery-side
    # ear. On L3 that tie is absent. The continuous rim is 126.2 deep.
    cap=blank(0,fourth,H,h,widths[3],2*step,307.2,307.2)
    cap=cap-box(-240,240,fourth-63.1,fourth+63.1,h,h+100)
    if k!=3:
        cap=cap-box(-92,92,0,fourth-63.1,h-19,h+100)
    store('finalDou',cap,0)
    return stock
