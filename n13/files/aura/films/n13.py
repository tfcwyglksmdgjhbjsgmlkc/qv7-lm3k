"""n13
The film is cut on the user's music: first hit 4.0, second wave 11.0, silence 25.5, the drop 29.95, end 40.25."""
from base import *
import camera as C
for n_, w_ in dict(f21=2.1, f25=2.5, f27=2.7, f30=3.0, f34=3.4, f44=4.4, f56=5.6).items(): C.SIZES[n_] = w_; C.LOOK[n_] = 4.95          # close-ups look at the face, not at the chest
C.LOOK["f44"] = C.LOOK["f56"] = 4.5
WORLD = "storm"; HERO, VILLAIN = "hx", "vx"
LINES = [("narrator", "Nobody has ever seen Milo | without his headphones."),
         ("vx", "YOU! Take them OFF!"),
         ("hx", "No."),
         ("vx", "I said... OFF!"),
         ("hx", "You'll wake it up."),
         ("vx", "Wake... WHAT?"),
         ("vx", "Put them back... please!"),
         ("hx", "Shh.")]
V = lengths(__file__, LINES)
CUT = dict(alone=0, ears=2.25, reveal=3.98, boss=5.9, no=8.0, stomp=10.95, off=13.4, shadow=15.6, wake=18.0, what=20.6, reach=23.3, quiet=25.5, slide=27.4, drop=29.95, lift=31.7, sky=33.9, beg=36.3, shh=38.35, end=40.25)
K_ = list(CUT); D = {a: (round(CUT[b] * 24) - round(CUT[a] * 24)) / 24 for a, b in zip(K_, K_[1:])}
NEAR = (0, -11, 0)
m = lambda **k: one("hx", **{**dict(crown=dict(off=0), pow=P(rim=.16)), **k})
g = lambda **k: one("vx", **{**dict(pow=P(rim=.14, eyes=1)), **k})
M, G, GN = m(), g(), g(at=NEAR)
EARS = {"Right Arm": (128, 12, -30), "Right Elbow": 92, "Left Arm": (128, -12, 30), "Left Elbow": 92, "Head": (-4, 0, 0)}          # both hands at the headphones
NECK = {"Right Arm": (92, 10, -28), "Right Elbow": 112, "Left Arm": (92, -10, 28), "Left Elbow": 112, "Head": (-10, 0, 0)}
REACH = {"Torso": (-20, 0, 0), "Head": (-10, 0, 0), "Right Arm": (88, 6, 0), "Right Elbow": 10, "Left Arm": (20, 0, 24)}
OPENED = dict(sky=1, lift=1, rain=0, dim=.55, eye=1)
SHOTS = [
    dict(name="alone", dur=D["alone"], who=dict(hx=m(face="hx_bored")), aura=dict(rain=1), **C.push(M, "body", 5.0, az=16, el=-2)),
    dict(name="ears", dur=D["ears"], who=dict(hx=m(face="hx_calm", to=dict(face="hx_closed"))), aura=dict(rain=1), **C.slide(M, "f30", az=-64, to=-36)),
    dict(name="reveal", dur=D["reveal"], who=dict(hx=M, vx=g(pose=WIDE)), aura=dict(rain=1, stomp=1), **C.over(M, G, side=1, ease="out", punch=[(.02, 1.4)], real=("run", .4))),
    dict(name="boss", dur=D["boss"], who=dict(hx=M, vx=g(say=("vx_shout", "vx_angry"), face="vx_shout", pose=KREST, to=dict(pose=POINT))), aura=dict(rain=1), **C.low(G, "body", "f44", az=-16, hand=.5, punch=[(.3, 1.0)], roll=-5, roll2=3)),
    dict(name="no", dur=D["no"], who=dict(hx=m(face="hx_bored", say=("hx_talk", "hx_bored"))), aura=dict(rain=1), **C.hold(M, "face", az=10)),
    dict(name="stomp", dur=D["stomp"], who=dict(hx=M, vx=g(to=dict(at=NEAR), walk=.62, face="vx_angry", pow=P(rim=.22, eyes=1, crack=.5))), aura=dict(rain=1, stomp=1), cam=((6.5, 7, 1.0), (0, -17, 11), 54), cam2=((4.2, 9.5, 1.3), (0, -11, 10.5), 56), ease="lin", hand=.5, shake=.03, shake2=.09, punch=[(.75, 1), (1.55, 1.4)]),
    dict(name="off", dur=D["off"], who=dict(hx=M, vx=g(at=NEAR, say=("vx_shout", "vx_angry"), face="vx_shout", to=dict(pose=ROAR), pow=P(rim=.22, eyes=1, flame=.7, rise=.6))), aura=dict(rain=1, dim=.3), **C.crash(GN, "body", "f34", az=8, punch=[(.9, 1.8)], shake=.05)),
    dict(name="shadow", dur=D["shadow"], who=dict(hx=m(face="hx_bored"), vx=g(at=NEAR, pose=ROAR, to=dict(pose=LEAN), face="vx_angry", pow=P(rim=.22, eyes=1, flame=.4))), aura=dict(rain=1, dim=.3), cam=((8.5, 17.5, 2.6), (-.6, -2.4, 7.2), 62), cam2=((6.8, 16, 2.0), (-.8, -2.4, 7.0), 60), ease="io", hand=.3),
    dict(name="wake", dur=D["wake"], who=dict(hx=m(face="hx_side", say=("hx_talk", "hx_calm"))), aura=dict(rain=1, dim=.3), **C.push(M, "f34", "f25", az=-26, el=-3)),
    dict(name="what", dur=D["what"], who=dict(hx=M, vx=g(at=NEAR, pose=LEAN, face="vx_shout", say=("vx_shout", "vx_scared"), pow=P(rim=.22, eyes=1))), aura=dict(rain=1, dim=.3), **C.low(GN, "f44", "f34", az=18, roll=4, roll2=-4, hand=.5)),
    dict(name="reach", dur=D["reach"], who=dict(hx=M, vx=g(at=NEAR, pose=LEAN, to=dict(pose=REACH), face="vx_angry", pow=P(rim=.22, eyes=1, flame=.5))), aura=dict(rain=1, dim=.35), aura2=dict(rain=1, dim=.55), **C.eyes(M, GN, ease="in", shake2=.06)),
    dict(name="quiet", dur=D["quiet"], who=dict(hx=m(face="hx_calm", to=dict(pose=EARS, face="hx_closed"), when=.35, feel="slow", still=1)), aura=dict(rain=0, fall=3.0, dim=.6), **C.push(M, "f56", "f44", az=14, el=1, hand=.05)),
    dict(name="slide", dur=D["slide"], who=dict(hx=m(face="hx_closed", pose=EARS, crown=dict(off=0), drop=1, keys=[(.55, dict(pose=NECK, crown=dict(off=1), feel="slow")), (2.1, dict(face="hx_power", pow=P(rim=.5, eyes=1)))], still=1)), aura=dict(rain=0, fall=3.0, dim=.7), still=.97, **C.push(M, "f56", "f44", az=-30, el=2, hand=.05)),
    dict(name="drop", dur=D["drop"], who=dict(hx=m(face="hx_power", pose=NECK, crown=dict(off=1), to=dict(pose=WIDE), when=.02, feel="hit", keys=[(.45, dict(pow=dict(rise=1), feel="soft"))], still=1, pow=P(rim=1, eyes=1, flame=1, rise=0, crack=.8, bolt=.7, sign=.6))), aura=dict(rain=0, fall=3.0, dim=.7), still=.55, **C.scale(M, az=-10, ease="lin", punch=[(.01, 2.0)], real=("run", .5))),
    dict(name="lift", dur=D["lift"], who=dict(hx=m(face="hx_power", pose=WIDE, crown=dict(off=1), still=1, pow=P(rim=1, eyes=1, flame=.8, rise=1, crack=.9)), vx=g(at=NEAR, pose=BACKOFF, face="vx_scared", to=dict(at=(3, -17, 5)), feel="slow", when=.3, shiver=.6)), aura=dict(rain=0, fall=3.0, dim=.6, sky=.12, lift=.1, eye=0), aura2=dict(rain=0, fall=3.0, dim=.5, sky=.7, lift=.7, eye=.10), still=.8, cam=((1.2, 13, 2.0), (0, -22, 13), 60), cam2=((2.6, 24, 2.6), (0, -22, 21), 66), ease="io", hand=.3, shake=.05, shake2=.02),
    dict(name="sky", dur=D["sky"], who=dict(hx=m(face="hx_power", pose=WIDE, crown=dict(off=1), still=1, pow=P(rim=1, flame=1, rise=1, crack=1)), vx=g(at=(6, -24, 12), pose=BACKOFF, face="vx_scared", shiver=1)), aura=dict(rain=0, fall=3.0, dim=.5, sky=.8, lift=.75, eye=.12), aura2=dict(rain=0, fall=3.0, dim=.45, sky=1, lift=1, eye=1), still=.9, cam=((1, 26, 2.2), (0, -60, 40), 68), cam2=((3, 62, 5.0), (0, -60, 52), 72), ease="io", hand=.25),
    dict(name="beg", dur=D["beg"], who=dict(hx=M, vx=g(at=(0, -16, 7), pose=BACKOFF, face="vx_beg", say=("vx_scared", "vx_beg"), shiver=1.3, pow=P(rim=.22, eyes=.6))), aura=dict(OPENED, fall=3.0), **C.high(g(at=(0, -16, 7)), "body", "f44", az=-14, el=20, roll=5, roll2=-3, hand=.4)),
    dict(name="shh", dur=D["shh"], who=dict(hx=m(face="hx_soft", pose=NECK, crown=dict(off=1), drop=1, say=("hx_talk", "hx_soft"), keys=[(.15, dict(pose=EARS, crown=dict(off=0), feel="soft")), (1.05, dict(pose=REST, feel="soft"))], pow=P(rim=.2))), aura=dict(rain=0, fall=3.0, dim=.4, sky=.5, lift=.3), aura2=dict(rain=1, dim=0, sky=0, lift=0), still=.75, **C.pull(M, "f44", "f56", az=12, el=0)),
]
T, DUR = starts(SHOTS); X = CUT["drop"]
AURA = dict(duration=DUR, bright=1.15, music_db=4,
    lines=[line(LINES, 0, .25), line(LINES, 1, 5.95, until=8.0, fx="roar", gain=1.6), line(LINES, 2, 9.1), line(LINES, 3, 13.45, fx="roar", gain=1.7), line(LINES, 4, 18.5), line(LINES, 5, 20.9, gain=1.6, top=True), line(LINES, 6, 36.4, until=38.35, fx="small", style="friend", gain=1.6), line(LINES, 7, 39.1, gain=1.3)],
    rain=[(0, .5), (3.9, .5), (4.0, .25), (25.4, .35), (25.5, 0), (38.4, 0), (40, .4)],
    sound=[S("boom", 4.0, .8), S("thunder_short", 4.05, .6), S("stomp", 11.7, 1.1), S("stomp", 12.5, 1.2), S("stones", 12.5, .5), S("boom", 14.3, .7), S("chain", 23.6, .5), S("cloth", 25.9, .6), S("heart", 26.2, 1.0), S("heart", 27.3, 1.0), S("heart", 28.4, 1.1), S("glint", 29.6, .5),
           S("boom", X, 1.4, wet=.4), S("tear", X + .05, .7, wet=.4), S("thunder_long", 31.7, .6), S("stones", 32.0, .5), S("boom", 34.9, .9, pitch=.7, wet=.5), S("cloth", 38.5, .5)],
    fx=[dict(kind="flash", at=3.98, dur=.12), dict(kind="speed", at=14.25, dur=.5), dict(kind="ink", at=X - .125, dur=.125, center=[.5, .42]), dict(kind="flash", at=X, dur=.2), dict(kind="ring", at=X, dur=.8, center=[.5, .62], size=.9, color="#ffb640")])
