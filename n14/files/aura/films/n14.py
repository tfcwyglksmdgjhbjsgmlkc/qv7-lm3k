"""n14
The film is cut on the user's music: first hit 4.0, second wave 11.0, silence 25.5, the drop 29.95, end 40.25."""
from base import *
import camera as C
for n_, w_ in dict(f27=2.7, f30=3.0, f34=3.4, f44=4.4, f56=5.6).items(): C.SIZES[n_] = w_; C.LOOK[n_] = 4.95 if w_ < 4 else 4.5
WORLD = "street"; HERO, VILLAIN = "hy", "vy"
TIMESTOP = (25.5, 29.95, 39.95)          # time gets slow, stands still, goes on
LINES = [("narrator", "The world ended at 7:59. | Teo had class at 8."),
         ("vy", "NOBODY PASSES!"),
         ("hy", "I have a test."),
         ("vy", "There is NO MORE SCHOOL!"),
         ("hy", "What time is it?"),
         ("vy", "Wait... WAIT!"),
         ("hy", "You're late.")]
V = lengths(__file__, LINES)
CUT = dict(stroll=0, city=2.3, crash=3.98, nobody=5.9, test=8.0, stomp=10.95, noschool=13.4, point=15.7, kitten=18.0, see=20.5, smash=23.2, wrist=25.5, watch=27.4, drop=29.95, walk=31.7, pick=34.1, wide=35.5, wait=37.4, late=38.75, end=40.25)
K_ = list(CUT); D = {a: (round(CUT[b] * 24) - round(CUT[a] * 24)) / 24 for a, b in zip(K_, K_[1:])}
t = lambda **k: one("hy", **{**dict(pow=P(rim=.12)), **k}); b = lambda **k: one("vy", **{**dict(pow=P(rim=.10, eyes=1)), **k})
NEAR = (0, -14, 0); T0, BN = t(), b(at=NEAR); FZ = 25.9
STROLL = {"Right Arm": (14, 0, 36), "Right Elbow": 80, "Left Arm": (6, 0, 5)}          # one hand on the strap of his bag
WATCH = {"Left Arm": (48, 0, -40), "Left Elbow": 84, "Right Arm": (6, 0, -5), "Head": (-17, 0, 8)}
CARRY = {"Right Arm": (30, 0, 40), "Right Elbow": 62, "Left Arm": (30, 0, -40), "Left Elbow": 62, "Head": (-6, 0, 0)}
SKY = {"Right Arm": (168, 4, 0), "Right Elbow": 4, "Left Arm": (10, 0, 30), "Head": (18, 0, 0), "Torso": (6, 0, 0)}
SMASH = {"Torso": (-30, 0, 0), "Head": (-8, 0, 0), "Right Arm": (50, 0, -10), "Left Arm": (50, 0, 10)}
B_ = lambda **k: b(at=NEAR, pose=SMASH, face="vy_shout", frozen=FZ, **k)          # he stands still with the world
STOPPED = dict(dim=.25, met=1)
SHOTS = [
    dict(name="stroll", dur=D["stroll"], who=dict(hy=t(at=(0, 32, 0), to=dict(at=(0, 25.5, 0)), walk=1.25, pose=STROLL, face="hy_bored")), aura=dict(kit=0), ease="lin", hand=.3, cam=((1.4, 21.5, 2.2), (0, 32, 3.5), 48), cam2=((.8, 16.5, 2.6), (0, 25.5, 3.7), 44)),
    dict(name="city", dur=D["city"], who=dict(hy=t(at=(0, 25.5, 0), to=dict(at=(0, 20.5, 0)), walk=1.25, pose=STROLL, face="hy_calm")), aura=dict(kit=0), ease="lin", hand=.3, cam=((-3.2, 36, 6.4), (0, 0, 9), 58), cam2=((-2.0, 30.5, 4.4), (0, -6, 10), 56)),
    dict(name="crash", dur=D["crash"], who=dict(hy=t(at=(0, 6, 0), pose=STROLL), vy=b(at=(0, -20, 26), pose=SMASH, to=dict(at=(0, -20, 0)), when=.0, feel="hit", keys=[(.75, dict(pose=WIDE, feel="heavy"))], face="vy_angry")), aura=dict(kit=0), ease="out", hand=.5, shake=.12, shake2=.0, punch=[(.12, 2.0)], cam=((2.6, 15.5, 2.4), (0, -16, 9), 60), cam2=((1.9, 13.0, 3.0), (0, -18, 10.5), 56)),
    dict(name="nobody", dur=D["nobody"], who=dict(vy=b(say=("vy_shout", "vy_angry"), face="vy_shout", pose=WIDE, to=dict(pose=POINT), pow=P(rim=.2, eyes=1, flame=.35))), aura=dict(kit=0), **C.low(b(), "body", "f44", az=5, hand=.5, punch=[(.25, 1.2)], roll=-5, roll2=3)),
    dict(name="test", dur=D["test"], who=dict(hy=t(face="hy_bored", say=("hy_talk", "hy_bored"), pose=STROLL)), aura=dict(kit=0), **C.push(T0, "f44", "f30", az=14, el=1)),
    dict(name="stomp", dur=D["stomp"], who=dict(hy=t(pose=STROLL), vy=b(to=dict(at=NEAR), walk=.62, face="vy_angry", pow=P(rim=.2, eyes=1, crack=.5))), aura=dict(kit=0), cam=((-3.6, 13.0, 1.4), (.2, -17, 9.5), 60), cam2=((-3.2, 11.8, 1.8), (.2, -14, 10), 62), ease="lin", hand=.5, shake=.04, shake2=.10, punch=[(.77, 1.2), (1.58, 1.6), (2.3, 1.2)]),
    dict(name="noschool", dur=D["noschool"], who=dict(vy=b(at=NEAR, say=("vy_shout", "vy_angry"), face="vy_shout", to=dict(pose=ROAR), pow=P(rim=.3, eyes=1, flame=.6, rise=.6))), aura=dict(kit=0), **C.crash(BN, "body", "f34", az=10, punch=[(.9, 1.8)], shake=.05)),
    dict(name="point", dur=D["point"], who=dict(vy=b(at=NEAR, face="vy_shout", pose=WIDE, to=dict(pose=SKY), feel="snap", when=.25, pow=P(rim=.2, eyes=1, flame=.3))), aura=dict(kit=0, met=1), cam=((-2.4, 9, 1.6), (0, -16, 13), 58), cam2=((-3.0, 13, 1.4), (7, -60, 48), 68), ease="io", hand=.4, shake=.0, shake2=.05),
    dict(name="kitten", dur=D["kitten"], who=dict(vy=b(at=NEAR, pose=SKY, face="vy_grin", pow=P(rim=.2, eyes=1))), aura=dict(kit=1, met=1), cam=((-.6, 5.5, 1.0), (2.4, -20, 9.5), 60), cam2=((.9, .4, .75), (2.0, -14, 4.2), 52), ease="io", hand=.3, shake=.03, shake2=.05, focus=(1.6, -4.5, .8)),
    dict(name="see", dur=D["see"], who=dict(hy=t(face="hy_look", pose=STROLL, say=("hy_talk", "hy_look"), to=dict(pose=dict(STROLL, Head=(-14, 0, -6)), feel="soft"))), aura=dict(kit=1, met=1), **C.slide(T0, "f34", az=-30, to=-6)),
    dict(name="smash", dur=D["smash"], who=dict(hy=t(pose=STROLL), vy=b(at=NEAR, face="vy_shout", pose=SKY, to=dict(pose=SMASH), when=.62, feel="hit", pow=P(rim=.3, eyes=1, flame=.5, crack=.6))), aura=dict(kit=1, met=1), cam=((6.0, 18, 4.5), (0, -12, 12), 60), cam2=((4.5, 20.5, 5.5), (0, -14, 15), 64), ease="lin", hand=.5, shake=.04, shake2=.05, punch=[(.70, 2.2)]),
    dict(name="wrist", dur=D["wrist"], who=dict(hy=t(face="hy_look", pose=STROLL, to=dict(pose=WATCH), when=.35, feel="slow", still=1)), aura=dict(kit=1, met=1, dim=.3), **C.push(T0, "f56", "f44", az=18, el=2, hand=.05)),
    dict(name="watch", dur=D["watch"], who={}, aura=dict(kit=0, dial=1, met=1, dim=.25), cam=((1.6, -3.4, 6.6), (.3, 6, 5.0), 36), cam2=((.4, -1.2, 5.6), (.1, 6, 5.0), 32), ease="io", hand=.05),
    dict(name="drop", dur=D["drop"], who=dict(hy=t(face="hy_power", pose=WATCH, to=dict(pose=WIDE), when=.35, feel="hit", still=1, pow=P(rim=.8, eyes=1, flame=.5, crack=.7, bolt=.3))), aura=dict(kit=1, **STOPPED, face=.6, fx=0, fy=9.5, fz=4.7, fs=3.0), aura2=dict(kit=1, **STOPPED, face=1, fx=0, fy=10, fz=7.2, fs=6.8), still=.5, ease="lin", hand=.15, punch=[(.01, 2.0)], path=[C.see(T0, "face", -8, 2, 36), C.see(T0, "body", -8, 3, 44), C.see(T0, "far", -6, 5, 50), C.see(T0, 20.0, -4, 7, 54)]),
    dict(name="walk", dur=D["walk"], who=dict(hy=t(at=(0, 8, 0), to=dict(at=(1.1, -1.9, 0)), walk=1.3, pose=STROLL, face="hy_calm", pow=P(rim=.35)), vy=B_()), aura=dict(kit=1, **STOPPED), ease="lin", hand=.25, path=[((-3.6, 18, 2.2), (.4, -10, 11), 60), ((-3.2, 12.5, 1.9), (.8, -11, 11), 62), ((-2.4, 7.0, 1.7), (1.0, -11, 10), 62)]),
    dict(name="pick", dur=D["pick"], who=dict(hy=t(at=(1.5, -2.6, 0), face="hy_soft", pose=CARRY, pow=P(rim=.3)), vy=B_()), aura=dict(kit=2, **STOPPED), still=.6, cam=((-1.4, -9.6, 2.6), (1.5, -2.6, 3.9), 40), cam2=((.2, -8.2, 3.2), (1.5, -2.6, 4.0), 36), ease="io", hand=.12),
    dict(name="wide", dur=D["wide"], who=dict(hy=t(at=(1.5, -2.6, 0), to=dict(at=(4.2, -9.5, 0)), walk=1.2, face="hy_soft", pose=CARRY, pow=P(rim=.8)), vy=B_()), aura=dict(kit=2, **STOPPED), still=.85, ease="io", hand=.2, path=[((-3.5, 9, 3.2), (1, -9, 9), 58), ((-7, 26, 11), (0, -12, 15), 62), ((-8, 50, 26), (0, -16, 20), 64)]),
    dict(name="wait", dur=D["wait"], who=dict(vy=B_(say=("vy_scared", "vy_beg")) | dict(face="vy_scared", shiver=.0)), aura=dict(kit=0, **STOPPED), **C.low(BN, "f56", "f44", az=10, hand=.3)),
    dict(name="late", dur=D["late"], who=dict(hy=t(at=(.6, -25, 0), to=dict(at=(.6, -31, 0)), walk=1.25, pose=CARRY, face="hy_bored", say=("hy_talk", "hy_smirk"), pow=P(rim=.35)), vy=B_()), aura=dict(kit=2, **STOPPED), still=.5, ease="lin", hand=.25, cam=((-1.6, -36.5, 2.0), (0, -20, 8.5), 58), cam2=((-1.2, -41.5, 2.2), (0, -22, 8.8), 58)),
]
T, DUR = starts(SHOTS); X = CUT["drop"]
AURA = dict(duration=DUR, bright=1.2, music_db=4,
    lines=[line(LINES, 0, .1, until=3.95), line(LINES, 1, 6.0, fx="roar", gain=1.6, until=8.0), line(LINES, 2, 8.9), line(LINES, 3, 13.5, fx="roar", gain=1.7, until=15.7), line(LINES, 4, 21.5), line(LINES, 5, 37.45, fx="small", style="friend", gain=1.6, until=38.75, top=True), line(LINES, 6, 38.95, gain=1.3, top=True)],
    sound=[S("step", a, .4) for a in (.4, .8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.2)] + [S("boom", 4.08, 1.3, wet=.3), S("stones", 4.15, .6), S("metal_heavy", 4.1, .6, pitch=.6), S("stomp", 11.72, 1.1), S("stomp", 12.53, 1.2), S("stomp", 13.25, 1.0), S("boom", 14.3, .7), S("thunder_long", 16.3, .8), S("hum", 18.0, .5, len=7, fade=1.5), S("meow", 19.0, .8), S("boom", 23.9, 1.4, wet=.3), S("metal_heavy", 23.95, .7, pitch=.7), S("stones", 24.0, .7), S("cloth", 25.9, .5)]
        + [S("heart", 26.3, .9), S("metal_0", 27.45, .5, pitch=2.0), S("heart", 27.9, .9), S("metal_0", 28.3, .6, pitch=2.0), S("metal_0", 29.15, .8, pitch=2.0), S("heart", 29.2, 1.0), S("boom", X, 1.4, wet=.4), S("tear", X + .05, .5, wet=.4), S("meow", 34.4, .8), S("purr", 34.9, .6, len=2), S("suck", 40.0, .6), S("boom", 40.0, 1.5)]
        + [S("step", 31.8 + i * .385, .6) for i in range(6)],
    fx=[dict(kind="flash", at=4.06, dur=.14), dict(kind="speed", at=14.25, dur=.5), dict(kind="flash", at=23.9, dur=.1), dict(kind="ink", at=X - .125, dur=.125, center=[.5, .5]), dict(kind="drain", at=X + .2, dur=9.8, amount=.30), dict(kind="flash", at=X, dur=.2), dict(kind="ring", at=X, dur=.9, center=[.5, .6], size=1.0, color="#ff4f9a"), dict(kind="flash", at=40.0, dur=.5)])
