"""n16
Two places: the city street and, when the eyes open, another world with the army (WARSHOTS). PART=street or PART=war chooses which one is baked; the picture numbers are the same.
The music is cut (n16.mp3): strong beats every .7135 s | 0, 7.14 | quiet 19.0 | the drop 19.6 | BOOM 22.48 | 26.8."""
import os
from base import *
import camera as C
from hills import hill
g_ = lambda x, y, z: (x, y, hill(x, y) + z)
WORLD = os.environ.get("PART", "street"); HERO, VILLAIN = "hz", "vz"; VOICE = {"narrator": ("am_michael", 1.15)}; BEAT = [b if b > .5 else 0 for b in json.load(open(H + "/films/n16_beat.json"))]
LINES = [("narrator", "In his city, | everybody must look at the king."),
         ("vz", "You! LOOK!"),
         ("vz", "You too!"),
         ("vz", "And YOU!"),
         ("narrator", "But not him."),
         ("vz", "LOOK at your king!"),
         ("hz", "No."),
         ("vz", "I said... LOOK!"),
         ("narrator", "Because if he looks..."),
         ("narrator", "they look too."),
         ("vz", "Close them... please!"),
         ("hz", "Too late."),
         ("narrator", "Now they all look at him.")]
V = lengths(__file__, LINES)
CUT = dict(walk=0, lin=2.85, oz=4.29, nia=5.71, all=7.13, him=8.58, king=10.0, no=11.44, look=12.86, hand=14.29, crowd=15.73, low=17.15, eye=18.56, out=19.58, boom=22.45, beg=23.9, late=25.33, end_=26.77, end=30)
WARSHOTS = ("out", "boom", "beg", "late")
K_ = list(CUT); D = {a: (round(CUT[b] * 24) - round(CUT[a] * 24)) / 24 for a, b in zip(K_, K_[1:])}
NEAR = (0, -11, 0); RISE_ = 19.62; BOOM = 22.48; STEP = .7135
i = lambda **k: one("hz", **{**dict(face="hz_closed", pow=P(rim=.12)), **k}); v = lambda **k: one("vz", **{**dict(face="vz_angry", pow=P(rim=.06, eyes=1)), **k})
I, G, GN = i(), v(), v(at=NEAR)
air = lambda **k: {**dict(rain=2, dust=.8, embers=1, beams=.8, kkey=.9, nkey=.30), **k}
LOOM = {"Torso": (-9, 0, 0), "Head": (7, 0, 0), "Right Arm": (20, 0, -26), "Left Arm": (20, 0, 26)}
GRAB = {"Torso": (-24, 0, 0), "Head": (-6, 0, 0), "Right Arm": (78, 0, 14), "Right Elbow": 16, "Left Arm": (10, 0, 30)}
RAISE = {"Torso": (4, 0, 0), "Head": (-4, 0, 0), "Right Arm": (150, 0, 0), "Right Elbow": 20, "Left Arm": (14, 0, 30)}
FULLP = P(rim=.9, eyes=1, flame=.55, rise=.7, crack=.8, bolt=.3); BLUE = dict(shades=RISE_, sun=.16, nkey=.45, kkey=.7, embers=.5, dust=0, stomp=BOOM)
SAYN = ("hz_talk_b", "hz_closed")          # he talks with his eyes shut
CITY = lambda **k: {**dict(rain=2), **k}
PHONE = {"Right Arm": (52, 0, 12), "Right Elbow": 62, "Left Arm": (52, 0, -12), "Left Elbow": 62, "Head": (-26, 0, 0), "Torso": (-4, 0, 0)}
WIPE = {"Right Arm": (40, 0, 20), "Right Elbow": 50, "Left Arm": (14, 0, 22), "Left Elbow": 40, "Head": (-20, 0, 10), "Torso": (-6, 0, 0)}
GASP = {"Torso": (9, 0, 0), "Head": (30, 0, 0), "Right Arm": (34, 0, -30), "Right Elbow": 40, "Left Arm": (30, 0, 30), "Left Elbow": 40}
STARE = {"Torso": (4, 0, 0), "Head": (26, 0, 0), "Right Arm": (8, 0, -8), "Left Arm": (8, 0, 8)}
KNEEL = {"Torso": (-20, 0, 0), "Head": (-24, 0, 0), "Right Arm": (34, 0, -8), "Left Arm": (34, 0, 8), "Left Leg": (80, 0, 0), "Left Knee": 82, "Right Leg": (4, 0, 0), "Right Knee": 88}
SPOT = dict(lin=(-4.2, 3.0, 0), oz=(4.6, 1.0, 0), nia=(-5.4, -4.5, 0), pip=(3.4, 7.2, 0), tj=(6.6, 9.5, 0))
AWAY = dict(lin=40, oz=-35, nia=70, pip=20, tj=-30)
def who(n, mood="calm", **k): return one(n, **{**dict(at=SPOT[n], face="%s_%s" % (n, mood), pow=P(rim=.1)), **k})
def face_to(n, x, y): import math; return 180 + math.degrees(math.atan2(x - SPOT[n][0], -(y - SPOT[n][1]))) * 1.0          # turned to the place (x, y)
BUSY = lambda *n: {q: who(q, "calm", yaw=AWAY[q], pose=WIPE if q == "oz" else PHONE) for q in n}
LOOKING = lambda x, y, *n, mood="scared", pose=None: {q: who(q, mood, yaw=face_to(q, x, y), pose=pose or STARE) for q in n}
ALL = ("lin", "oz", "nia", "pip", "tj")
def made_to_look(n, size, az, hit, **k):
    """Seen with the eyes of the king: busy, the beat, and the head flies up."""
    p = who(n, "calm", yaw=AWAY[n], pose=WIPE if n == "oz" else PHONE, to=dict(yaw=180, pose=GASP, face=n + ("_shocked" if n != "oz" else "_scared")), when=hit, feel="snap"); q = dict(p, yaw=180)
    return dict(name=n, dur=D[n], who={n: p, **{o: v_ for o, v_ in BUSY(*ALL).items() if o != n}}, aura=CITY(), still=.8, ease="lin", hand=.3, cam=C.see(q, size + 1.6, az, 33, 30), cam2=C.see(q, size - .4, az * .6, 30, 27), punch=[(hit, 2.0)], **k)


SHOTS = [
    dict(name="walk", dur=D["walk"], who=dict(vz=v(at=(0, -46, 0), to=dict(at=(0, -30, 0)), walk=.5 / STEP, beat=0, pow=P(rim=.1, eyes=1, crack=.4)), **BUSY(*ALL)), aura=CITY(), cam=((-1.6, 17.5, 1.3), (.2, -36, 9.5), 58), cam2=((-1.0, 12.5, 1.7), (.1, -30, 11.5), 62), ease="lin", hand=.4, shake=.02, shake2=.05, punch=[(0, 1.2), (.71, 1.0), (1.43, 1.2), (2.14, 1.4)]),
    made_to_look("lin", 7.0, 16, .73, roll=-4, roll2=2),
    made_to_look("oz", 7.4, -18, .73, roll=5, roll2=-2),
    made_to_look("nia", 6.4, 14, .73, roll=-5, roll2=3),
    dict(name="all", dur=D["all"], who=dict(vz=v(at=(0, -28, 0), to=dict(at=(0, -20, 0)), walk=.5 / STEP, beat=7.14, face="vz_grin", pow=P(rim=.1, eyes=1, crack=.5)), **LOOKING(0, -20, *ALL)), aura=CITY(), still=.6, ease="lin", hand=.4, punch=[(.02, 1.2), (.73, 1.5)], cam=((-9.5, 22, 7.5), (0, -14, 8), 58), cam2=((-5.0, 24, 5.0), (0, -14, 9.5), 58)),
    dict(name="him", dur=D["him"], who=dict(hz=I, **LOOKING(0, -20, *ALL)), aura=CITY(), still=.8, ease="io", hand=.2, cam=((.4, -13.5, 10.5), (0, 6, 3.0), 52), cam2=((.2, -4.2, 6.2), (0, 6, 4.1), 36)),
    dict(name="king", dur=D["king"], who=dict(hz=I, vz=v(say=("vz_shout", "vz_angry"), face="vz_shout", pose=LOOM, to=dict(pose=POINT))), aura=CITY(), **C.low(G, "body", 4.4, az=6, hand=.4, punch=[(.02, 2.0)], roll=-5, roll2=3)),
    dict(name="no", dur=D["no"], who=dict(hz=i(say=SAYN), **LOOKING(0, -20, "lin", "oz", "pip", "tj")), aura=CITY(), cam=((1.9, .6, 4.5), (0, 6, 4.35), 34), cam2=((1.1, 1.9, 4.6), (0, 6, 4.45), 32), ease="io", hand=.15),
    dict(name="look", dur=D["look"], who=dict(vz=v(at=NEAR, say=("vz_shout", "vz_angry"), face="vz_shout", pose=LOOM, to=dict(pose=ROAR), pow=P(rim=.2, eyes=1, flame=.5, rise=.5))), aura=CITY(), **C.crash(GN, "body", 4.0, az=8, punch=[(.04, 1.8)], shake=.05)),
    dict(name="hand", dur=D["hand"], who=dict(hz=I, vz=v(at=NEAR, pose=RAISE, to=dict(pose=GRAB), when=.25, feel="heavy", pow=P(rim=.2, eyes=1, flame=.25))), aura=CITY(), cam=((-8.5, 15.5, 2.4), (1.2, -3, 8.0), 62), cam2=((-7.2, 14.5, 1.6), (1.2, -3, 8.2), 64), ease="lin", hand=.3),
    dict(name="crowd", dur=D["crowd"], who=dict(hz=I, **{q: dict(a, at=(a["at"][0] * .52, a["at"][1] * .35 + 8.5, 0), to=dict(at=(a["at"][0] * .78, a["at"][1] * .45 + 13, 0), pose=BACKOFF, face=q + "_afraid"), when=.1, feel="heavy", shiver=.8) for q, a in LOOKING(0, 6, *ALL, pose=REST).items()}), aura=CITY(dim=.1), still=.6, cam=((-1.5, -11.0, 5.2), (0, 7, 3.2), 50), cam2=((1.2, -8.0, 4.4), (0, 7, 3.4), 50), ease="lin", hand=.5, punch=[(.02, 1.0), (.72, 1.0)]),
    dict(name="low", dur=D["low"], who=dict(hz=i(), vz=v(at=NEAR, pose=GRAB, face="vz_shout", pow=P(rim=.25, eyes=1, flame=.4))), aura=CITY(dim=.15), aura2=CITY(dim=.35), path=[((2.5, -29, 33), (0, 4, 2), 52), ((1.6, -14, 29), (0, 6, 3), 50), ((.6, -2.0, 16), (0, 6, 4), 44), ((-1.2, -.6, 4.3), (0, 6, 4.4), 38)], ease="io", hand=.3, shake2=.03),
    dict(name="eye", dur=D["eye"], who=dict(hz=i(still=1, keys=[(.60, dict(face="hz_bored")), (.70, dict(face="hz_power", pow=P(rim=.5, eyes=1), feel="snap"))])), aura=CITY(dim=.35), aura2=CITY(dim=.55), still=.97, ease="io", hand=.04, cam=((-1.2, -.6, 4.3), (0, 6, 4.4), 38), cam2=((.34, 3.3, 4.80), (.27, 6, 4.72), 25)),
    dict(name="out", dur=D["out"], who=dict(hz=i(face="hz_power", still=1, pow=FULLP, to=dict(pose=WIDE), when=.1, feel="heavy"), vz=v(at=NEAR, pose=LOOM, face="vz_scared", to=dict(at=(0, -19, 0), pose=BACKOFF), when=.05, feel="hit", pow=P(rim=.06, eyes=.6))), aura=air(**BLUE), still=.5, ease="io", hand=.25, shake=.06, shake2=.02, rolls=[0, 3, -5, 4, -2, 0], path=[((.34, 3.3, 4.80), (.27, 6, 4.72), 25), ((.8, -2.5, 4.4), (0, 8, 4.6), 46), ((8.5, -9, 8.5), (0, 16, 5), 56), ((9, -32, 23), (0, 24, 5), 60), ((3, -58, 40), (0, 32, 6), 62), ((0, -76, 54), (0, 42, 8), 62)]),
    dict(name="boom", dur=D["boom"], who=dict(hz=i(face="hz_power", still=1, pose=WIDE, pow=dict(FULLP, ring=0), to=dict(pow=dict(FULLP, flame=1, ring=1)), when=.02, feel="soft"), vz=v(at=(0, -19, 0), pose=BACKOFF, face="vz_scared", to=dict(at=(0, -25, 0)), when=.02, feel="hit", shiver=1)), aura=air(**BLUE), still=.5, cam=((0, -76, 54), (0, 42, 8), 62), cam2=((0, -84, 60), (0, 46, 8), 63), ease="out", hand=.3, shake=.9, shake2=.0, punch=[(.02, 3.0)]),
    dict(name="beg", dur=D["beg"], who=dict(hz=i(face="hz_power", pow=P(rim=.8, eyes=1)), vz=v(at=(0, -22, 0), pose=BACKOFF, face="vz_scared", say=("vz_scared", "vz_beg"), shiver=1.4, pow=P(rim=.1, eyes=.5))), aura=air(**BLUE), cam=((1.6, -4, 9.2), (0, -22, 14.0), 50), cam2=((.8, -7, 11.0), (0, -22, 14.6), 44), ease="io", hand=.4, roll=4, roll2=-2),
    dict(name="late", dur=D["late"], who=dict(hz=i(face="hz_power", still=1, say=("hz_power_talk", "hz_power"), pose=REST, pow=P(rim=.9, eyes=1, flame=.3, rise=.4))), aura=air(**BLUE), still=.6, cam=((.3, -6.5, 2.4), (0, 14, 7.0), 54), cam2=((.1, -1.6, 3.9), (0, 9, 5.0), 42), ease="io", hand=.2),
    dict(name="end_", dur=D["end_"], who=dict(hz=i(at=(0, 1, 0), yaw=0, to=dict(at=(0, 9, 0)), walk=.5 / STEP * 2, beat=26.8, pow=P(rim=.5)), vz=v(at=(0, -19, -3.4), pose=KNEEL, face="vz_closed", pow=P(rim=.05)), **LOOKING(0, 8, *ALL, mood="look", pose=REST)), aura=CITY(), still=.5, ease="io", hand=.3, punch=[(.02, .8)], path=[((1.5, 13, 2.4), (0, 1, 4.2), 46), ((1.0, 19, 3.2), (0, 4, 4.6), 50), ((-1.0, 27, 6.5), (0, 2, 5.5), 54)]),
]
T, DUR = starts(SHOTS); X = CUT["out"]
AURA = dict(duration=DUR, bright=1.14, music_db=4,
    lines=[line(LINES, 0, .1, until=2.85), line(LINES, 1, 3.0, fx="roar", gain=1.6, until=4.29), line(LINES, 2, 4.5, fx="roar", gain=1.6, until=5.71), line(LINES, 3, 5.9, fx="roar", gain=1.6, until=7.13), line(LINES, 4, 8.95, gain=1.2, until=10.0), line(LINES, 5, 10.08, fx="roar", gain=1.6, until=11.44), line(LINES, 6, 11.85, gain=1.2, until=12.86), line(LINES, 7, 12.94, fx="roar", gain=1.7, until=14.29), line(LINES, 8, 14.5, gain=1.2, until=15.73), line(LINES, 9, 17.35, gain=1.2, until=18.56), line(LINES, 10, 23.96, fx="small", style="friend", gain=1.6, until=25.33, top=True), line(LINES, 11, 25.7, fx="dark", gain=1.3, until=26.77), line(LINES, 12, 27.2, gain=1.2)],
    sound=[S("heart", 18.85, 1.1), S("glint", 19.25, .6), S("boom", X, 1.1, wet=.3), S("tear", X + .05, .5, wet=.3), S("riser", BOOM, .5), S("boom", BOOM, 1.8, wet=.4)],          # no footsteps: the king walks on the bass
    fx=[dict(kind="speed", at=12.95, dur=.4), dict(kind="ink", at=X - .125, dur=.125, center=[.5, .45]), dict(kind="flash", at=X, dur=.16), dict(kind="ring", at=X, dur=.7, center=[.5, .6], size=.9, color="#35d6ff"), dict(kind="ink", at=BOOM - .09, dur=.085, center=[.5, .6]), dict(kind="flash", at=BOOM, dur=.25), dict(kind="ring", at=BOOM, dur=1.0, center=[.5, .62], size=1.3, color="#35d6ff"), dict(kind="shake", at=BOOM, dur=.7, size=.03), dict(kind="flash", at=26.77, dur=.14)])
